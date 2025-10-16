"ui";
 
// Auto.js 6 打开支付宝脚本
// 该脚本用于自动打开支付宝应用

// 启动支付宝应用
function openAlipay() {
    toast("正在尝试打开支付宝...");
    
    // 方式一：通过应用包名启动（推荐）
    try {
        launch("com.eg.android.AlipayGphone");
        toast("支付宝已启动");
        // 等待应用启动
        sleep(3000);
        // 点击指定坐标
        click(360, 1394);
        toast("已点击坐标(360, 1394)");
    } catch (e) {
        toast("启动支付宝失败: " + e);
        
        // 方式二：通过应用名称启动（备用方案）
        try {
            launchApp("支付宝");
            toast("通过应用名称启动支付宝成功");
            // 等待应用启动
            sleep(3000);
            // 点击指定坐标
            click(360, 1394);
            toast("已点击坐标(360, 1394)");
        } catch (e2) {
            toast("无法启动支付宝，请确认已安装支付宝应用");
            console.error("启动失败:", e2);
        }
    }
}

// 主程序入口
openAlipay();