import type { ProfileConfig } from "@/types/config";
import { withUserConfig } from "../utils/config-overlay.ts";

/**
 * 博主资料：头像 / 名称 / 简介 / 社交链接（侧栏 Profile 卡片、页脚、RSS 作者等消费）。
 * 类型见 src/types/config.ts。
 */
export const profileConfig: ProfileConfig = withUserConfig("profile", {
	avatar: "assets/images/avatar3.jpg", // Relative to the /src directory. Relative to the /public directory if it starts with '/'
	name: "Mclaine 🎨",
	bio: "Larping as a self-taught polymath engineer, computer generalist. 我不知道该怎么办了。",
	links: [
		{
			name: "mclnoot@duck.com",
			icon: "fa7-solid:envelope", // Visit https://icones.js.org/ for icon codes
			// You will need to install the corresponding icon set if it's not already included
			// `pnpm add @iconify-json/<icon-set-name>`
			// list of supported icons: "@iconify-json/fa7-brands": "^1.2.4",
			//"@iconify-json/fa7-solid": "^1.2.5",
			//"@iconify-json/material-symbols": "^1.2.101",
			//"@iconify-json/simple-icons": "^1.2.104",
			//"@iconify-json/ic": "^1.2.4",
			url: "mailto:mclnoot@duck.com",
		},
		{
			name: "Steam",
			icon: "fa7-brands:steam",
			url: "https://steamcommunity.com/id/sussy_yoshi/",
		},
		{
			name: "GitHub",
			icon: "fa7-brands:github",
			url: "https://github.com/FanMclaine",
		},
		{
			name: "X / Twitter",
			icon: "fa7-brands:x-twitter",
			url: "https://x.com/Mclnoot",
		},
		{
			name: "Fediverse",
			icon: "fa7-brands:fediverse",
			url: "https://miruku.cafe/@Mclnoot",
		},
	],
});
