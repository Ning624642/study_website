// 动态加载头部和底部模块
function loadModules(pageTitle) {
    // 获取当前页面的路径，确定模块加载路径
    const currentPath = window.location.pathname;
    
    // 使用更健壮的方式判断是否在子目录中
    // 检查是否包含 'mechanics' 或 'electromagnetism' 目录
    const isInMechanics = currentPath.includes('mechanics') || currentPath.includes('MECHANICS');
    const isInElectromagnetism = currentPath.includes('electromagnetism') || currentPath.includes('ELECTROMAGNETISM');
    const isInSubdirectory = isInMechanics || isInElectromagnetism;
    
    // 根据是否在子目录中设置路径
    const modulePath = isInSubdirectory ? '../modules/' : 'modules/';
    const stylesPath = isInSubdirectory ? '../styles.css' : 'styles.css';

    // 确保样式表路径正确并优先加载
    const styleLink = document.createElement('link');
    styleLink.rel = 'stylesheet';
    styleLink.href = stylesPath;
    document.head.appendChild(styleLink);
    
    // 加载头部模块
    fetch(modulePath + 'head.html')
        .then(response => response.text())
        .then(data => {
            // 解析head.html内容并追加到现有head中，而不是替换整个innerHTML
            const parser = new DOMParser();
            const doc = parser.parseFromString(data, 'text/html');
            
            // 复制meta标签
            const metaTags = doc.head.querySelectorAll('meta');
            metaTags.forEach(tag => {
                if (!document.querySelector(`meta[charset="${tag.charset}"]`) && 
                    !document.querySelector(`meta[name="${tag.name}"]`)) {
                    document.head.appendChild(tag.cloneNode(true));
                }
            });
            
            document.title = pageTitle;
        });

    // 加载页面头部
    fetch(modulePath + 'header.html')
        .then(response => response.text())
        .then(data => {
            const container = document.createElement('div');
            container.innerHTML = data;
            container.querySelector('#page-title').textContent = pageTitle;
            const headerElement = container.firstChild;
            
            // 尝试找到.container元素，如果存在则将header插入到container内部的最前面
            const mainContainer = document.querySelector('.container');
            if (mainContainer) {
                mainContainer.insertBefore(headerElement, mainContainer.firstChild);
            } else {
                // 如果没有.container元素，则插入到body的最前面
                document.body.insertBefore(headerElement, document.body.firstChild);
            }
        });

    // 加载底部模块
    fetch(modulePath + 'footer.html')
        .then(response => response.text())
        .then(data => {
            const container = document.createElement('div');
            container.innerHTML = data;
            document.body.appendChild(container.firstChild);
        });
}
