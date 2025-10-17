
/**
 * 从Gitee下载并执行JS脚本
 * @param {string} giteeUrl Gitee原始文件链接
 * @param {string} scriptName 脚本名称（可选，用于标识）
 */
function executeScriptFromGitee(giteeUrl, scriptName) {
    try {
        toast("正在下载脚本" + (scriptName ? ": " + scriptName : "") + "...");
        
        // 发起HTTP请求获取脚本内容
        let response = http.get(giteeUrl);
        
        if (response.statusCode === 200) {
            let scriptContent = response.body.string();
            toast("脚本下载成功，开始执行...");
            
            // 执行脚本
            if (scriptName) {
                engines.execScript(scriptName, scriptContent);
            } else {
                engines.execScript("gitee_script", scriptContent);
            }
            
            return true;
        } else {
            toast("下载失败，HTTP状态码: " + response.statusCode);
            return false;
        }
    } catch (e) {
        toast("执行Gitee脚本时出错: " + e.message);
        return false;
    }
}


// 实际使用示例：
executeScriptFromGitee("https://gitee.com/senior-one121/new-control-software/raw/main/closeWeChat.js", "关闭微信脚本");