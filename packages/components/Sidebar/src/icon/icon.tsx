import { defineComponent, h } from 'vue'

export default defineComponent({
	name: 'SlideLineIcon',
	render() {
		return (
			<svg
				xmlns="http://www.w3.org/2000/svg"
				fill="none"
				viewBox="0 0 10 24"
				width="10"
				height="24"
				class=""
				stroke-width="2"
				stroke-linecap="round"
				stroke-linejoin="round"
			>
				<rect
					x=".48"
					y=".48"
					width="9.04"
					height="23.04"
					rx="1.52"
					stroke="var(--fill-bg-color)"
					stroke-width=".96"
				></rect>
				<rect x="3.1" y="6.24" width=".96" height="11.52" fill="var(--fill-text-color)"></rect>
				<rect x="5.98" y="6.24" width=".96" height="11.52" fill="var(--fill-text-color)"></rect>
			</svg>
		)
	}
})
