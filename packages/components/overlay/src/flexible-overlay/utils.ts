export function getScrollParents(element: HTMLElement): Array<HTMLElement | (Window & typeof globalThis) | Document> {
	const overflowRegex = /(auto|scroll|hidden)/
	const doms: Array<HTMLElement | (Window & typeof globalThis) | Document> = [window, document]
	for (
		let parent: HTMLElement | null = element;
		(parent = parent.parentElement);
		parent.parentElement !== document.body
	) {
		const style = window.getComputedStyle(parent)
		if (overflowRegex.test(style.overflow + style.overflowX + style.overflowY)) {
			doms.push(parent)
			// return parent
		}
	}
	console.log(doms);

	return doms
}
