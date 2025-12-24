import React, { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import Snowfall from "./components/Snowfall";
import RetroCamera from "./components/RetroCamera";
import PolaroidPhoto from "./components/PolaroidPhoto";
import type { PolaroidPhoto as PolaroidPhotoType } from "./types";

const captions = [
	"Jolly Times",
	"Winter Magic",
	"Season's Greetings",
	"Warm & Cozy",
	"Pure Joy",
	"Merry & Bright",
	"Cozy Cocoa Vibes",
	"Under the Mistletoe",
	"Holly Jolly",
	"Festive Cheer",
	"Snow Day Fun",
	"Christmas Spirit",
];

const getRandomCaption = (): string => {
	return captions[Math.floor(Math.random() * captions.length)];
};

const App: React.FC = () => {
	const [photos, setPhotos] = useState<PolaroidPhotoType[]>([]);
	const [isCapturing, setIsCapturing] = useState(false);

	const handleCapture = (imageData: string) => {
		if (isCapturing) return;

		setIsCapturing(true);

		const newPhoto: PolaroidPhotoType = {
			id: uuidv4(),
			imageData,
			caption: getRandomCaption(),
			timestamp: Date.now(),
			rotation: (Math.random() - 0.5) * 20,
			x: 100,
			y: window.innerHeight - 550,
			isDeveloping: true,
		};

		setPhotos((prev) => [...prev, newPhoto]);

		// Reset capture state after 1 second
		setTimeout(() => {
			setIsCapturing(false);
		}, 1000);
	};

	const handleDragEnd = (id: string, x: number, y: number) => {
		setPhotos((prev) => prev.map((p) => (p.id === id ? { ...p, x, y } : p)));
	};

	return (
		<div className="min-h-screen bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460] overflow-hidden relative">
			{/* Snowfall effect */}
			<Snowfall />

			{/* Christmas title */}
			<div className="fixed top-8 left-1/2 transform -translate-x-1/2 z-10 text-center">
				<h1 className="text-6xl font-bold text-white mb-3 christmas-title">
					🎄 Christmas Polaroid 🎄
				</h1>
				<p className="text-2xl text-yellow-300 drop-shadow-md font-light tracking-wide">
					Capture Your Holiday Memories!
				</p>
			</div>

			{/* Photo wall area */}
			<div className="fixed inset-0 z-5 pointer-events-none">
				{photos.map((photo) => (
					<div key={photo.id} className="pointer-events-auto">
						<PolaroidPhoto photo={photo} onDragEnd={handleDragEnd} />
					</div>
				))}
			</div>

			{/* Retro camera */}
			<RetroCamera onCapture={handleCapture} isCapturing={isCapturing} />
		</div>
	);
};

export default App;
