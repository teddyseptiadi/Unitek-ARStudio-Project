import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, Type } from '@google/genai';
import ModelPreviewAndQR from './ModelPreviewAndQR';
// FIX: Import 'types.ts' to make global types available.
import '../types';

const CreateView: React.FC = () => {
    const [stream, setStream] = useState<MediaStream | null>(null);
    const [capturedImages, setCapturedImages] = useState<string[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [loadingMessage, setLoadingMessage] = useState<string>('');
    const [foundModel, setFoundModel] = useState<ThreeDModel | null>(null);
    const [error, setError] = useState<string | null>(null);
    
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    // Function to start the camera
    const startCamera = async () => {
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
        }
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

    useEffect(() => {
        // Start camera on component mount if no model is found yet
        if (!foundModel) {
            startCamera();
        }

        // Cleanup function to stop camera when component unmounts or view changes
        return () => {
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
            }
        };
    }, [foundModel]);


    const handleCapture = () => {
        if (videoRef.current && canvasRef.current && capturedImages.length < 5) {
            const video = videoRef.current;
            const canvas = canvasRef.current;
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            const context = canvas.getContext('2d');
            if(context){
                context.drawImage(video, 0, 0, canvas.width, canvas.height);
                const dataUrl = canvas.toDataURL('image/jpeg');
                setCapturedImages(prevImages => [...prevImages, dataUrl]);
            }
        }
    };
    
    const handleDeleteImage = (index: number) => {
        setCapturedImages(prevImages => prevImages.filter((_, i) => i !== index));
    }

    const handleReset = () => {
        setCapturedImages([]);
        setFoundModel(null);
        setError(null);
        startCamera(); // Restart camera
    };

    const handleGenerateModel = async () => {
        if (capturedImages.length === 0) return;

        setIsLoading(true);
        setError(null);
        setFoundModel(null);
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
            setStream(null);
        }

        try {
            setLoadingMessage('Analyzing object from all angles...');
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
            
            const imageParts = capturedImages.map(image => {
                const base64Data = image.split(',')[1];
                return {
                    inlineData: {
                        mimeType: 'image/jpeg',
                        data: base64Data,
                    },
                };
            });

            const textPart = {
                text: `From these multiple images showing an object from various angles, identify the object. Then, find the best possible publicly downloadable, free-to-use 3D model in GLB format that is a very close match to the object's geometry and appearance. It's important the result feels like a 3D version of the captured object. Provide a name for the model and the direct URL to the .glb file. If you can also find a USDZ version for iOS, provide that URL as well. If no suitable model exists, return empty strings for the URLs.`
            };

            setLoadingMessage('Searching global 3D database...');
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: { parts: [...imageParts, textPart] },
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

            setLoadingMessage('Compiling AR experience...');
            const resultText = response.text.trim();
            const resultJson = JSON.parse(resultText);

            if (resultJson.modelUrl) {
                setFoundModel({
                    id: `gen-${Date.now()}`,
                    name: resultJson.modelName,
                    url: resultJson.modelUrl,
                    iosUrl: resultJson.iosModelUrl || undefined,
                    thumbnail: capturedImages[0], // Use the first image as the thumbnail
                });
            } else {
                setError("Sorry, I couldn't find a matching 3D model. Please try another object or different angles.");
            }

        } catch (err) {
            console.error("Error generating model:", err);
            setError("An error occurred while finding the model. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    const hasStartedCapture = capturedImages.length > 0;

    return (
        <div className="animate-fade-in w-full">
            <main className="px-4 sm:px-6 lg:px-8 py-8">
                 <div className="max-w-4xl mx-auto text-center">
                    {!foundModel && (
                        <>
                            <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                                Scan an Object
                            </h2>
                            <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-400">
                                Our AI will analyze your photos to construct the best possible 3D match for your object. Capture it from a few different angles for the best results. (Max 5 photos)
                            </p>
                        </>
                    )}

                    {!foundModel && (
                        <div className="mt-8 aspect-video w-full max-w-2xl mx-auto bg-gray-800 rounded-lg overflow-hidden border-2 border-gray-700 relative flex items-center justify-center">
                            {isLoading ? (
                                <div className="absolute inset-0 bg-black bg-opacity-70 flex flex-col items-center justify-center z-20">
                                    <svg className="animate-spin -ml-1 mr-3 h-10 w-10 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    <p className="text-white text-lg mt-4">{loadingMessage}</p>
                                </div>
                            ) : (
                                <video ref={videoRef} autoPlay playsInline muted className="h-full w-full object-cover"></video>
                            )}
                            <canvas ref={canvasRef} className="hidden"></canvas>
                        </div>
                    )}

                    {error && <p className="mt-4 text-red-400">{error}</p>}
                    
                    {!foundModel && !isLoading && (
                        <>
                            {capturedImages.length > 0 && (
                                <div className="mt-6">
                                    <h3 className="text-lg font-medium text-gray-300">Captured Angles:</h3>
                                    <div className="mt-4 flex justify-center flex-wrap gap-4">
                                        {capturedImages.map((image, index) => (
                                            <div key={index} className="relative w-24 h-24 rounded-md overflow-hidden border-2 border-gray-600">
                                                <img src={image} alt={`Capture ${index + 1}`} className="w-full h-full object-cover" />
                                                <button onClick={() => handleDeleteImage(index)} className="absolute top-0 right-0 bg-red-600 text-white rounded-full p-1 text-xs leading-none hover:bg-red-700">
                                                    &#x2715;
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            <div className="mt-8 flex justify-center space-x-4">
                                {hasStartedCapture ? (
                                    <button onClick={handleReset} className="inline-flex items-center justify-center px-6 py-3 border border-gray-600 text-base font-medium rounded-md text-white bg-gray-700 hover:bg-gray-600">
                                        Start Over
                                    </button>
                                ) : null }

                                <button 
                                    onClick={handleCapture} 
                                    disabled={capturedImages.length >= 5}
                                    className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-500 disabled:cursor-not-allowed"
                                >
                                    {hasStartedCapture ? 'Add Another Angle' : 'Capture Photo'}
                                </button>
                                
                                {hasStartedCapture && (
                                    <button onClick={handleGenerateModel} className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-green-600 hover:bg-green-700">
                                        Generate AR Model
                                    </button>
                                )}
                            </div>
                        </>
                    )}

                    <div id="preview-section">
                        {foundModel && <ModelPreviewAndQR model={foundModel} />}
                        {foundModel && (
                             <button onClick={handleReset} className="mt-8 inline-flex items-center justify-center px-6 py-3 border border-gray-600 text-base font-medium rounded-md text-white bg-gray-700 hover:bg-gray-600">
                                Scan a New Object
                            </button>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default CreateView;
