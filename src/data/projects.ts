/**
 * 项目页数据源（纯内容）。
 * 页面展示与筛选规则由 src/config/projectsConfig.ts 控制。
 */
import type { ProjectItem } from "@/types/projectsConfig";

export const projectsData: ProjectItem[] = [
	{
		key: "shirone",
		title: "This Website: Shirone",
		summary:
			"Based by an Astro blog theme shaped around an M3E component system, expressive content, and resilient client navigation.",
		category: "theme",
		phase: "building",
		technologies: ["Astro", "Svelte", "TypeScript", "Tailwind CSS"],
		icon: "material-symbols:deployed-code-outline-rounded",
		cover: "/assets/projects/shirone.webp",
		coverAlt: "Shirone theme homepage preview",
		featured: true,
		repository: "https://github.com/LyraVoid/Shirone",
		year: "2026",
	},
	{
		key: "larp",
		title: "OSIRF: Open Source Intelligence Reconnaissance Framework",
		summary: "A kernel-level root solution for Android, built on APatch.",
		category: "cybersecurity",
		phase: "shipped",
		technologies: ["Python", "Shodan", "API"],
		icon: "material-symbols:terminal-rounded",
		repository: "https://github.com/FanMClaine/OSIRF",
	},
];

/** 获取所有项目数据列表 */
export function getProjectsList(): ProjectItem[] {
	return projectsData;
}
