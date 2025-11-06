import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, Type } from '@google/genai';
import ModelPreviewAndQR from './ModelPreviewAndQR';
// FIX: Removed import for ThreeDModel as it is now available globally.

const CreateView: React.FC = () => {
    const [stream, setStream] = useState<MediaStream | null>(null);
    const [capturedImage, setCapturedImage] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [loadingMessage, setLoadingMessage] = useState<string>('');
    const [foundModel, setFoundModel] = useState<ThreeDModel | null>(null);
    const [error, setError] = useState<string | null>(null);
    
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const startCamera = async () => {
            if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
                try {
                    const mediaStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
                    setStream(mediaStream);
                    if (videoRef.current) {
                        videoRef.current.srcObject = mediaStream;
                    }
                } catch (err) {
                    console.error("Error accessing camera: ", err);
                    setError("Could not access the camera. Please check permissions and try again.");
                }
            }
        };

        if (!capturedImage) {
            startCamera();
        }

        return () => {
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
            }
        };
    }, [capturedImage]);

    const handleCapture = () => {
        if (videoRef.current && canvasRef.current) {
            const video = videoRef.current;
            const canvas = canvasRef.current;
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            const context = canvas.getContext('2d');
            if(context){
                context.drawImage(video, 0, 0, canvas.width, canvas.height);
                const dataUrl = canvas.toDataURL('image/jpeg');
                setCapturedImage(dataUrl);
            }
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
                setStream(null);
            }
        }
    };

    const handleRetake = () => {
        setCapturedImage(null);
        setFoundModel(null);
        setError(null);
    };

    const handleFindModel = async () => {
        if (!capturedImage) return;

        setIsLoading(true);
        setError(null);
        setFoundModel(null);

        try {
            setLoadingMessage('Analyzing your image...');
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
            
            const base64Data = capturedImage.split(',')[1];
            
            const imagePart = {
                inlineData: {
                    mimeType: 'image/jpeg',
                    data: base64Data,
                },
            };

            const textPart = {
                text: `Analyze the main object in this image. Find a publicly downloadable, free-to-use 3D model in GLB format that closely matches the object. Provide a name for the model and the direct URL to the .glb file. If you can also find a USDZ version for iOS, provide that URL as well. If you cannot find a suitable model, return empty strings for the URLs.`
            };

            setLoadingMessage('Searching for 3D models...');
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: { parts: [imagePart, textPart] },
                config: {
                    responseMimeType: "application/json",
                    responseSchema: {
                        type: Type.OBJECT,
                        properties: {
                            modelName: { type: Type.STRING, description: 'A descriptive name for the 3D model found.' },
                            modelUrl: { type: Type.STRING, description: 'The direct URL to the .glb 3D model file.' },
                            iosModelUrl: { type: Type.STRING, description: 'Optional: The direct URL to a .usdz version of the model.' }
                        },
                        required: ["modelName", "modelUrl"]
                    }
                }
            });

            setLoadingMessage('Generating AR experience...');
            const resultText = response.text.trim();
            const resultJson = JSON.parse(resultText);

            if (resultJson.modelUrl) {
                setFoundModel({
                    id: `gen-${Date.now()}`,
                    name: resultJson.modelName,
                    url: resultJson.modelUrl,
                    iosUrl: resultJson.iosModelUrl || undefined,
                    thumbnail: capturedImage,
                });
            } else {
                setError("Sorry, I couldn't find a matching 3D model. Please try another object.");
            }

        } catch (err) {
            console.error("Error generating model:", err);
            setError("An error occurred while finding the model. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="animate-fade-in w-full">
            <main className="px-4 sm:px-6 lg:px-8 py-8">
                 <div className="max-w-4xl mx-auto text-center">
                    {!foundModel && (
                        <>
                            <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                                {capturedImage ? 'Confirm Your Object' : 'Scan an Object'}
                            </h2>
                            <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-400">
                                {capturedImage ? 'Looks good? Let\'s find a 3D model for this object.' : 'Point your camera at an object and capture a photo. We\'ll use AI to find a 3D model for it.'}
                            </p>
                        </>
                    )}

                    <div className="mt-8 aspect-video w-full max-w-2xl mx-auto bg-gray-800 rounded-lg overflow-hidden border-2 border-gray-700 relative flex items-center justify-center">
                        {isLoading && (
                             <div className="absolute inset-0 bg-black bg-opacity-70 flex flex-col items-center justify-center z-20">
                                <svg className="animate-spin -ml-1 mr-3 h-10 w-10 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                <p className="text-white text-lg mt-4">{loadingMessage}</p>
                             </div>
                        )}
                        {capturedImage && !isLoading && <img src={capturedImage} className="object-contain h-full w-full" alt="Captured object" />}
                        {!capturedImage && <video ref={videoRef} autoPlay playsInline muted className="h-full w-full object-cover"></video>}
                        <canvas ref={canvasRef} className="hidden"></canvas>
                    </div>

                    {error && <p className="mt-4 text-red-400">{error}</p>}
                    
                    <div className="mt-8 flex justify-center space-x-4">
                        {!capturedImage && !isLoading && (
                            <button onClick={handleCapture} className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700">
                                Capture Photo
                            </button>
                        )}
                        {capturedImage && !isLoading && !foundModel && (
                            <>
                                <button onClick={handleRetake} className="inline-flex items-center justify-center px-6 py-3 border border-gray-600 text-base font-medium rounded-md text-white bg-gray-700 hover:bg-gray-600">
                                    Retake
                                </button>
                                <button onClick={handleFindModel} className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700">
                                    Find 3D Model
                                </button>
                            </>
                        )}
                    </div>

                    <div id="preview-section">
                        {foundModel && <ModelPreviewAndQR model={foundModel} />}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default CreateView;