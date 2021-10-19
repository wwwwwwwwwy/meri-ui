import { onMounted } from 'vue';
// 添加标题小动效
const animationTitle = () => {
    onMounted(() => {
        const mainTitle = document.getElementById('main-title')
        mainTitle.addEventListener('mouseenter', () => {
            mainTitle.innerText = 'Merï UI'
        })
        mainTitle.addEventListener('mouseleave', () => {
            mainTitle.innerText = 'Meri UI'
        })
    })
}

// 添加主题切换按钮
const toggleTheme = () => {
    let isDark = localStorage.getItem('isDark');
    if (isDark) {
        document.documentElement.classList.add('dark');
    }
    setTimeout(function () {
        if (!document.getElementById('toggle-dark-button')) {
            const navBar = document.getElementsByClassName('nav-bar')[0];
            const toggleDom = document.createElement("button");
            toggleDom.id = 'toggle-dark-button';
            toggleDom.title = isDark ? '切换为默认主题' : '切换为深色主题';
            toggleDom.classList.add('toggle-dark-button');
            toggleDom.innerHTML =
                `<svg id="theme" style="display: ${isDark ? 'none' : 'block'};" class="icon" focusable="false" viewBox="0 0 32 32"><path d="M16 12.005a4 4 0 1 1-4 4a4.005 4.005 0 0 1 4-4m0-2a6 6 0 1 0 6 6a6 6 0 0 0-6-6z" fill="currentColor"></path><path d="M5.394 6.813l1.414-1.415l3.506 3.506L8.9 10.318z" fill="currentColor"></path><path d="M2 15.005h5v2H2z" fill="currentColor"></path><path d="M5.394 25.197L8.9 21.691l1.414 1.415l-3.506 3.505z" fill="currentColor"></path><path d="M15 25.005h2v5h-2z" fill="currentColor"></path><path d="M21.687 23.106l1.414-1.415l3.506 3.506l-1.414 1.414z" fill="currentColor"></path><path d="M25 15.005h5v2h-5z" fill="currentColor"></path><path d="M21.687 8.904l3.506-3.506l1.414 1.415l-3.506 3.505z" fill="currentColor"></path><path d="M15 2.005h2v5h-2z" fill="currentColor"></path></svg><svg style="display: ${isDark ? 'block' : 'none'};" id="theme1" class="icon" focusable="false" viewBox="0 0 32 32"><path d="M13.502 5.414a15.075 15.075 0 0 0 11.594 18.194a11.113 11.113 0 0 1-7.975 3.39c-.138 0-.278.005-.418 0a11.094 11.094 0 0 1-3.2-21.584M14.98 3a1.002 1.002 0 0 0-.175.016a13.096 13.096 0 0 0 1.825 25.981c.164.006.328 0 .49 0a13.072 13.072 0 0 0 10.703-5.555a1.01 1.01 0 0 0-.783-1.565A13.08 13.08 0 0 1 15.89 4.38A1.015 1.015 0 0 0 14.98 3z" fill="currentColor"></path></svg>`
            navBar.appendChild(toggleDom);
            toggleDom.addEventListener('click', () => {
                isDark = !isDark;
                toggleDom.title = isDark ? '切换为默认主题' : '切换为深色主题';
                if (isDark) {
                    document.getElementById('theme').style.display = 'none';
                    document.getElementById('theme1').style.display = 'block';
                    document.documentElement.classList.add('dark');
                    localStorage.setItem('isDark', isDark);
                } else {
                    document.getElementById('theme1').style.display = 'none';
                    document.getElementById('theme').style.display = 'block';
                    document.documentElement.classList.remove('dark');
                    localStorage.removeItem('isDark');
                }
            });
        }
    }, 200)
};

// 最新的版本号
const fetchReleaseTag = () => {
    fetch('https://api.github.com/repos/vitejs/docs-cn/releases/latest')
        .then((res) => res.json())
        .then((json) => {
            const mainTitle = document.getElementById('main-title')
            mainTitle.style.position = 'relative'

            const docsReleaseTag = document.createElement('span')
            docsReleaseTag.classList.add('release-tag')
            const releaseTagName = json.tag_name
            docsReleaseTag.innerText = releaseTagName

            if (releaseTagName !== undefined) {
                mainTitle.appendChild(docsReleaseTag)
            }
        })
}

export {
    animationTitle, toggleTheme, fetchReleaseTag
}