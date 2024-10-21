import { defineComponent, h } from 'vue'

export default defineComponent({
	name: 'SlideIconRight',
	render() {
		return (
			<svg
				xmlns="http://www.w3.org/2000/svg"
				fill="none"
				viewBox="0 0 28 28"
				width="36"
				height="36"
				class=""
				stroke-width="2"
				stroke-linecap="round"
				stroke-linejoin="round"
			>
				<rect width="28" height="28" rx="14" transform="matrix(-1 0 0 1 28 0)" fill="transparent"></rect>
				<mask id="a" fill="transparent">
					<path
						fill-rule="evenodd"
						clip-rule="evenodd"
						d="M10.322 15.061v-2H18v-2.06l4 3-4 3v-1.94h-7.678z"
					></path>
				</mask>
				<path
					fill-rule="evenodd"
					clip-rule="evenodd"
					d="M10.322 15.061v-2H18v-2.06l4 3-4 3v-1.94h-7.678z"
					fill="var(--fill-text-color)"
				></path>
				<path
					d="M10.322 13.061h-1v-1h1v1zm0 2v1h-1v-1h1zm7.678-2h1v1h-1v-1zm0-2.06h-1v-2l1.6 1.2-.6.8zm4 3l.6-.8 1.067.8-1.067.8-.6-.8zm-4 3l.6.8-1.6 1.2v-2h1zm0-1.94v-1h1v1h-1zm-6.678-2v2h-2v-2h2zm6.678 1h-7.678v-2H18v2zm1-3.06v2.06h-2v-2.06h2zm2.4 3.8l-4-3 1.2-1.6 4 3-1.2 1.6zm-4 1.4l4-3 1.2 1.6-4 3-1.2-1.6zm1.6-1.14v1.94h-2v-1.94h2zm-8.678-1H18v2h-7.678v-2z"
					fill="var(--fill-text-color)"
					mask="url(#a)"
				></path>
				<mask id="b" fill="transparent">
					<path d="M11.304 8.001h-2v12h2v-12z"></path>
				</mask>
				<path d="M11.304 8.001h-2v12h2v-12z" fill="var(--fill-text-color)"></path>
				<path
					d="M11.304 8.001v-1h1v1h-1zm-2 0h-1v-1h1v1zm0 12v1h-1v-1h1zm2 0h1v1h-1v-1zm0-11h-2v-2h2v2zm-1-1v12h-2v-12h2zm-1 11h2v2h-2v-2zm1 1v-12h2v12h-2z"
					fill="var(--fill-text-color)"
					mask="url(#b)"
				></path>
			</svg>
		)
	}
})
