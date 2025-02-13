import React from 'react';
import Placeholder from './Placeholder';


const componentsMap: any = {
	default: {
		ModalNewsletter: Placeholder,
		Carousel: Placeholder,
		ServiceList: Placeholder,
		ProductSlider: Placeholder,
		ProductList: Placeholder,
		PromotionalBanner: Placeholder,
		PromotionalBanner2: Placeholder,
		ScrollingBanner: Placeholder,
	},
	neon: {
		ModalNewsletter: Placeholder,
		Carousel: Placeholder,
		ServiceList: Placeholder,
		ProductSlider: Placeholder,
		ProductList: Placeholder,
		PromotionalBanner: Placeholder,
		PromotionalBanner2: Placeholder,
		ScrollingBanner: Placeholder,
	},
};

export type ComponentsMapType = {
	[theme: string]: {
		[componentName: string]: React.ComponentType<any>;
	};
};

export const visiblePropsMap: Record<string, string[]> = {
	ModalNewsletter: [], // oculta tudo
	Carousel: [], // oculta tudo (sem props editáveis)
	ServiceList: [], // idem
	ScrollingBanner: [], // idem

	ProductSlider: ['title'], // exibe só "title" (oculta "products")
	PromotionalBanner: ['src'],
	PromotionalBanner2: ['src'],
	ProductList: ['title', 'xs', 'maxItems'], // oculta "products"
};
export default componentsMap;
