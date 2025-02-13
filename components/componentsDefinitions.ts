/**
 * Cada definição descreve o que é permitido e como inicializar.
 */
export interface ComponentDefinition {
	type: string; // ex: "Grid", "Container", "Typography" ...
	label: string; // Nome que aparece no editor
	canHaveChildren: boolean; // se pode ter "children" ou não
	allowedChildren: string[]; // lista de "type" que pode ser filho
	themes: string[]; // ex: ["default", "neon"]
	defaultTheme: string; // qual theme será escolhido inicialmente
	defaultProps: Record<string, any>; // props iniciais
}

export const componentDefinitions: ComponentDefinition[] = [
	{
		type: 'Grid',
		label: 'Grid Layout',
		canHaveChildren: true,
		allowedChildren: ['Container'], // Somente Container pode ser filho
		themes: ['default', 'neon'],
		defaultTheme: 'default',
		defaultProps: {},
	},
	{
		type: 'Container',
		label: 'Container',
		canHaveChildren: true,
		allowedChildren: ['Typography', 'PromotionalBanner', 'ProductList'],
		themes: ['default', 'neon'],
		defaultTheme: 'default',
		defaultProps: {},
	},
	{
		type: 'Typography',
		label: 'Typography',
		canHaveChildren: false,
		allowedChildren: [],
		themes: ['default', 'neon'],
		defaultTheme: 'default',
		defaultProps: {
			text: 'Hello World',
		},
	},
	{
		type: 'PromotionalBanner',
		label: 'Promotional Banner',
		canHaveChildren: false,
		allowedChildren: [],
		themes: ['default', 'neon'],
		defaultTheme: 'default',
		defaultProps: {
			src: '/assets/images/banners/promo_01.jpg',
		},
	},
	{
		type: 'ProductList',
		label: 'Product List',
		canHaveChildren: false,
		allowedChildren: [],
		themes: ['default', 'neon'],
		defaultTheme: 'default',
		defaultProps: {
			title: 'Mais Vendidos',
			maxItems: 6,
			products: 'home.products',
		},
	},
	// Adicione quantos quiser...
];

// para lookup rápido por "type"
export const componentDefinitionMap: Record<string, ComponentDefinition> = {};
componentDefinitions.forEach(def => {
	componentDefinitionMap[def.type] = def;
});
