import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import type { PanInfo } from "framer-motion";
import type { PolaroidPhoto as PolaroidPhotoType } from "../types";

interface PolaroidPhotoProps {
	photo: PolaroidPhotoType;
	onDragEnd: (id: string, x: number, y: number) => void;
}

const PolaroidPhoto: React.FC<PolaroidPhotoProps> = ({ photo, onDragEnd }) => {
	const [isDeveloping, setIsDeveloping] = useState(true);

	useEffect(() => {
		const timer = setTimeout(() => {
			setIsDeveloping(false);
		}, 4000);
		return () => clearTimeout(timer);
	}, []);

	const handleDragEnd = (
		_event: MouseEvent | TouchEvent | PointerEvent,
		info: PanInfo
	) => {
		const newX = photo.x + info.offset.x;
		const newY = photo.y + info.offset.y;
		onDragEnd(photo.id, newX, newY);
	};

	return (
		<motion.div
			className="absolute cursor-grab active:cursor-grabbing polaroid-frame"
			style={{
				width: "280px",
				height: "340px",
				padding: "16px 16px 60px 16px",
				borderRadius: "8px",
			}}
			initial={{
				y: photo.y + 100,
				x: photo.x,
				scale: 0.8,
				opacity: 0,
				rotate: 0,
			}}
			animate={{
				y: photo.y,
				x: photo.x,
				scale: 1,
				opacity: 1,
				rotate: photo.rotation,
			}}
			transition={{ duration: 0.8, ease: "easeOut" }}
			drag
			dragMomentum={false}
			onDragEnd={handleDragEnd}
		>
			{/* Photo area */}
			<motion.div
				className="w-full h-full bg-gray-200 overflow-hidden rounded-sm"
				style={{
					filter: isDeveloping
						? "blur(12px) brightness(1.8) grayscale(0.8) sepia(0.3)"
						: "blur(0px) brightness(1) grayscale(0) sepia(0)",
				}}
				transition={{ duration: 4, ease: "easeInOut" }}
			>
				<img
					src={photo.imageData}
					alt={photo.caption}
					className="w-full h-full object-cover"
				/>
			</motion.div>

			{/* Caption */}
			<div className="absolute bottom-4 left-4 right-4 text-center">
				<p className="handwriting text-2xl text-gray-800 font-semibold">
					{photo.caption}
				</p>
			</div>

			{/* Developing indicator */}
			{isDeveloping && (
				<motion.div
					className="absolute inset-0 flex items-center justify-center bg-black/20 rounded-lg"
					initial={{ opacity: 1 }}
					animate={{ opacity: 0 }}
					transition={{ duration: 4 }}
				>
					<span className="text-white font-bold text-lg tracking-wider">
						Developing...
					</span>
				</motion.div>
			)}
		</motion.div>
	);
};

export default PolaroidPhoto;
