import React, { useRef, useEffect, useState } from "react";
import { Camera } from "lucide-react";

interface RetroCameraProps {
	onCapture: (imageData: string) => void;
	isCapturing: boolean;
}

const RetroCamera: React.FC<RetroCameraProps> = ({
	onCapture,
	isCapturing,
}) => {
	const videoRef = useRef<HTMLVideoElement>(null);
	const [stream, setStream] = useState<MediaStream | null>(null);
	const [error, setError] = useState<string>("");

	useEffect(() => {
		const initCamera = async () => {
			try {
				const mediaStream = await navigator.mediaDevices.getUserMedia({
					video: {
						width: 640,
						height: 640,
						facingMode: "user",
					},
				});
				setStream(mediaStream);
				if (videoRef.current) {
					videoRef.current.srcObject = mediaStream;
				}
			} catch (err) {
				setError("Unable to access camera. Please grant permission.");
				console.error("Camera error:", err);
			}
		};

		initCamera();

		return () => {
			if (stream) {
				stream.getTracks().forEach((track) => track.stop());
			}
		};
	}, []);

	const handleCapture = () => {
		if (isCapturing || !videoRef.current) return;

		const canvas = document.createElement("canvas");
		canvas.width = 640;
		canvas.height = 640;
		const ctx = canvas.getContext("2d");
		if (ctx && videoRef.current) {
			ctx.drawImage(videoRef.current, 0, 0, 640, 640);
			const imageData = canvas.toDataURL("image/jpeg", 0.8);
			onCapture(imageData);
		}
	};

	return (
		<div className="fixed bottom-8 left-8 z-10">
			{/* Camera body */}
			<div className="relative camera-body rounded-xl shadow-2xl p-5 border-4 border-red-950">
				{/* Camera top decoration */}
				<div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-36 h-5 bg-red-950 rounded-t-lg"></div>

				{/* Viewfinder */}
				<div className="relative bg-black rounded-lg overflow-hidden mb-4 border-4 border-gray-800 shadow-inner">
					<video
						ref={videoRef}
						autoPlay
						playsInline
						muted
						className="w-52 h-52 object-cover"
					/>
					{error && (
						<div className="absolute inset-0 flex items-center justify-center bg-gray-900 text-white text-xs p-3 text-center">
							{error}
						</div>
					)}
				</div>

				{/* Capture button */}
				<button
					onClick={handleCapture}
					disabled={isCapturing}
					className="w-full camera-button rounded-full p-3 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
				>
					<div className="bg-gradient-to-b from-red-500 to-red-700 rounded-full w-14 h-14 mx-auto flex items-center justify-center shadow-inner">
						<Camera className="w-7 h-7 text-white" />
					</div>
				</button>

				{/* Camera bottom decoration */}
				<div className="mt-4 flex justify-between items-center">
					<div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full border-3 border-yellow-700 shadow-md"></div>
					<div className="flex gap-2">
						<div className="w-2.5 h-2.5 bg-gray-600 rounded-full"></div>
						<div className="w-2.5 h-2.5 bg-gray-600 rounded-full"></div>
						<div className="w-2.5 h-2.5 bg-gray-600 rounded-full"></div>
					</div>
				</div>
			</div>

			{/* Photo slot */}
			<div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-24 h-2.5 bg-gray-800 rounded-t-sm"></div>
		</div>
	);
};

export default RetroCamera;
