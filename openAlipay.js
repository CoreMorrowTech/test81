

launch("com.eg.android.AlipayGphone");
toast("支付宝已启动");
// 等待应用启动
sleep(3000);
// 点击指定坐标
click(360, 1394);
toast("已点击坐标(360, 1394)");



toast("开始下滑操作，共10次");
    
for (let i = 0; i < 10; i++) {
    // 随机生成3-10秒的延迟
    let delay = Math.floor(Math.random() * 8) + 3;
    toast("第" + (i+1) + "次下滑，等待" + delay + "秒");
    
    // 等待随机时间
    sleep(delay * 1000);
    
    // 执行下滑操作 (从屏幕中间向下滑动)
    // 假设屏幕分辨率为720x1544，从(360, 800)滑动到(360, 400)
    swipe(60, 800, 60, 600, 50);
    toast("第" + (i+1) + "次下滑完成");
}

toast("所有下滑操作已完成");