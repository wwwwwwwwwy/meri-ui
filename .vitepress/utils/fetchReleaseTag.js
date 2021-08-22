import { onMounted } from 'vue'

export default function fetchReleaseTag() {
    onMounted(() => {
        // 添加小动效
        const mainTitle = document.getElementById('main-title')
        mainTitle.addEventListener('mouseenter', () => {
            mainTitle.innerText = 'Merï UI'
        })
        mainTitle.addEventListener('mouseleave', () => {
            mainTitle.innerText = 'Meri UI'
        })
        // fetch('https://api.github.com/repos/vitejs/docs-cn/releases/latest')
        //     .then((res) => res.json())
        //     .then((json) => {
        //         const mainTitle = document.getElementById('main-title')
        //         mainTitle.style.position = 'relative'

        //         const docsReleaseTag = document.createElement('span')
        //         docsReleaseTag.classList.add('release-tag')
        //         const releaseTagName = json.tag_name
        //         docsReleaseTag.innerText = releaseTagName

        //         if (releaseTagName !== undefined) {
        //             mainTitle.appendChild(docsReleaseTag)
        //         }
        //     })
    })
}
