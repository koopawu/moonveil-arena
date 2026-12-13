# Moonveil Arena · 月隐台 · 剑心试炼

> gpt6.3astra 测试

一款东方奇幻风格的 2.5D 单人 Roguelike 小游戏。扮演剑客云澈，在月隐台击退三波妖灵，挑战炎魔。前两波结束后，各有一次随机三选一的强化机会。

![月隐台游戏画面](preview.png)

## 开始游戏

[在线试玩 Moonveil Arena](https://koopawu.github.io/moonveil-arena/index.html)

下载 [index.html](./index.html) 的原始文件，在现代浏览器中打开，点击「开启试炼」。图片和游戏逻辑都已内嵌，离线即可游玩。触屏设备建议横屏。

| 操作 | 键盘 | 触屏 |
| --- | --- | --- |
| 移动 | WASD 或方向键 | 左侧摇杆 |
| 自动锁定最近的敌人 | 长按 J | 长按剑气 |
| 短暂无敌并冲刺 | K | 踏风 |
| 范围攻击 | L | 万剑诀 |
| 选择强化 | 1、2、3 | 点击卡片 |
| 暂停或继续 | Esc | 右上角暂停键或继续按钮 |

炎魔的红圈会锁定你当时的位置。看到红圈后，沿移动方向使用踏风离开范围。

## 修改与构建

游戏使用原生 JavaScript 和 Canvas 2D。编辑 `src/template.html` 修改玩法和界面，场景和角色图集分别保存在 `src/bg.webp` 和 `src/sheet.webp`。

在仓库根目录运行 `node build.cjs` 重新生成单文件版本。构建仅依赖 Node.js 内置模块。提交修改时请一并更新 `index.html`。
