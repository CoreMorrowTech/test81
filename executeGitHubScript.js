// 从GitHub加载并执行JS脚本的Auto.js 6脚本
toast("开始从GitHub加载JS脚本");

/**
 * 从GitHub下载并执行JS脚本
 * @param {string} githubUrl GitHub原始文件链接
 * @param {string} scriptName 脚本名称（可选，用于标识）
 */
function executeScriptFromGitHub(githubUrl, scriptName) {
    try {
        toast("正在下载脚本" + (scriptName ? ": " + scriptName : "") + "...");
        
        // 发起HTTP请求获取脚本内容
        let response = http.get(githubUrl);
        
        if (response.statusCode === 200) {
            let scriptContent = response.body.string();
            toast("脚本下载成功，开始执行...");
            
            // 执行脚本
            if (scriptName) {
                engines.execScript(scriptName, scriptContent);
            } else {
                engines.execScript("github_script", scriptContent);
            }
            
            return true;
        } else {
            toast("下载失败，HTTP状态码: " + response.statusCode);
            return false;
        }
    } catch (e) {
        toast("执行GitHub脚本时出错: " + e.message);
        return false;
    }
}

/**
 * 从GitHub下载脚本并保存到本地后执行
 * @param {string} githubUrl GitHub原始文件链接
 * @param {string} localPath 本地保存路径
 */
function downloadAndExecuteScript(githubUrl, localPath) {
    try {
        toast("正在下载脚本到本地...");
        
        // 下载脚本内容
        let response = http.get(githubUrl);
        
        if (response.statusCode === 200) {
            let scriptContent = response.body.string();
            
            // 保存到本地
            files.write(localPath, scriptContent);
            toast("脚本已保存到: " + localPath);
            
            // 执行本地脚本
            engines.execScriptFile(localPath);
            return true;
        } else {
            toast("下载失败，HTTP状态码: " + response.statusCode);
            return false;
        }
    } catch (e) {
        toast("下载并执行脚本时出错: " + e.message);
        return false;
    }
}

/**
 * 批量执行多个GitHub脚本
 * @param {Array} scriptList 脚本列表 [{url: "GitHub链接", name: "脚本名称"}, ...]
 */
function executeMultipleGitHubScripts(scriptList) {
    for (let i = 0; i < scriptList.length; i++) {
        let scriptInfo = scriptList[i];
        toast("正在执行 (" + (i+1) + "/" + scriptList.length + "): " + scriptInfo.name);
        
        executeScriptFromGitHub(scriptInfo.url, scriptInfo.name);
        sleep(2000); // 脚本间间隔2秒，确保有足够时间执行
    }
    toast("所有GitHub脚本执行完成");
}

// 使用示例1: 执行单个GitHub脚本
// 注意：需要将下面的URL替换为实际的GitHub原始文件链接
// executeScriptFromGitHub("https://raw.githubusercontent.com/用户名/仓库名/分支名/文件名.js", "示例脚本");

// 使用示例2: 下载并执行脚本
// downloadAndExecuteScript(
//     "https://raw.githubusercontent.com/用户名/仓库名/分支名/文件名.js",
//     files.path("./downloaded_script.js")
// );

// 使用示例3: 批量执行多个GitHub脚本
// executeMultipleGitHubScripts([
//     {url: "https://raw.githubusercontent.com/用户名/仓库名/分支名/文件1.js", name: "脚本1"},
//     {url: "https://raw.githubusercontent.com/用户名/仓库名/分支名/文件2.js", name: "脚本2"}
// ]);

// 测试执行（请替换为实际的GitHub链接）
// executeScriptFromGitHub("https://raw.githubusercontent.com/username/repository/branch/script.js", "测试脚本");

toast("GitHub脚本加载程序初始化完成");