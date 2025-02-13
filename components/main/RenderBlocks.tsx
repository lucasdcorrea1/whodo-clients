// components/RenderBlocks.tsx

import React from 'react';
import componentsMap from '../componentsMap';

// Cada item = {type, theme, props}
interface BlockItem {
	type: string;
	theme: keyof typeof componentsMap; // "default" | "neon" etc.
	props: Record<string, any>;
}

interface RenderBlocksProps {
	blocks: BlockItem[];
}

export default function RenderBlocks({ blocks }: RenderBlocksProps) {
	return (
		<>
			{blocks.map((block, index) => {
				const { type, theme, props } = block;

				const TheComponent = componentsMap[theme]?.[type];

				if (!TheComponent) {
					return (
						<div key={index} style={{ border: '1px solid red', padding: 8 }}>
							<p>
								Componente <strong>{String(type)}</strong> não encontrado no theme <strong>{String(theme)}</strong>.
							</p>
						</div>
					);
				}

				return <TheComponent key={index} {...props} />;
			})}
		</>
	);
}
