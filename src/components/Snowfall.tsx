import React from "react";

interface Snowflake {
	id: number;
	left: string;
	delay: string;
	duration: string;
	size: string;
}

// 在组件外部生成雪花数组，避免每次渲染重新生成
const generateSnowflakes = (): Snowflake[] => {
	return Array.from({ length: 50 }, (_, i) => ({
		id: i,
		left: `${Math.random() * 100}%`,
		delay: `${Math.random() * 5}s`,
		duration: `${5 + Math.random() * 10}s`,
		size: `${2 + Math.random() * 4}px`,
	}));
};

const snowflakes = generateSnowflakes();

const Snowfall: React.FC = () => {
	return (
		<div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
			{snowflakes.map((snowflake) => (
				<div
					key={snowflake.id}
					className="absolute rounded-full bg-white opacity-80"
					style={{
						left: snowflake.left,
						width: snowflake.size,
						height: snowflake.size,
						animation: `snowfall ${snowflake.duration} linear infinite`,
						animationDelay: snowflake.delay,
					}}
				/>
			))}
			<style>{`
        @keyframes snowfall {
          0% {
            transform: translateY(-10px) rotate(0deg);
          }
          100% {
            transform: translateY(100vh) rotate(360deg);
          }
        }
      `}</style>
		</div>
	);
};

export default Snowfall;
