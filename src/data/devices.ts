/**
 * 设备展示页数据源（纯内容）。
 * 页面展示与筛选规则由 src/config/devicesConfig.ts 控制。
 */
import type { DeviceItem } from "@/types/devicesConfig";

export const devicesData: DeviceItem[] = [
	{
		id: "dell",
		name: 'Dell Vostro 3700"',
		brand: "Dell",
		category: "laptop",
		status: "active",
		specs: "Intel Core i3 M 370 / 8GB ",
		description: "Primary workstation for development, design, and tomfoolery.",
		icon: "material-symbols:laptop-mac-rounded",
		featured: false,
		year: "2010",
		link: "https://www.dell.com",
	},
	{
		id: "smsng",
		name: "Samsung A06",
		brand: "Samsung",
		category: "mobile",
		status: "active",
		specs: "White / 64GB",
		description: "Daily driver smartphone.",
		icon: "material-symbols:phone-iphone",
		featured: false,
		year: "2024",
	},
	{
		id: "kz",
		name: "KZ EDC PRO",
		brand: "KZ",
		category: "audio",
		status: "active",
		specs: "Silver / IEM",
		description: "Impressive budget In-ear monitor for music and gaming.",
		icon: "material-symbols:headphones-rounded",
		featured: true,
		year: "2023",
	},
];

/** 获取所有设备数据列表 */
export function getDevicesList(): DeviceItem[] {
	return devicesData;
}
