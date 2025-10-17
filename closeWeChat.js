function killAppMethod3(name) {
    // 打开最近任务列表
    recents();
    sleep(1000);
    
    // 查找目标应用卡片
    var appCard = desc(name + ",未加锁").findOne().bounds();
    
    // 从应用卡片中心滑动到屏幕右侧
    swipe(appCard.centerX(), appCard.centerY(), 
          device.width, appCard.centerY(), 300);
    sleep(1000);
    
    // 返回桌面
    home();
    sleep(1000);
}

// 使用示例：关闭QQ
killAppMethod3("微信");
