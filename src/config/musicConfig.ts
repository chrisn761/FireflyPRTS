import type { MusicPlayerConfig } from "../types/musicConfig";

// 音乐播放器配置
export const musicPlayerConfig: MusicPlayerConfig = {
	// 是否在导航栏显示音乐播放器入口
	showInNavbar: true,

	// 是否在侧边栏显示音乐播放器组件
	showInSidebar: true,

	// 使用方式："meting" 使用 Meting API，"local" 使用本地音乐列表
	mode: "local",

	// 默认音量 (0-1)
	volume: 0.7,

	// 播放模式：'list'=列表循环, 'one'=单曲循环, 'random'=随机播放
	playMode: "list",

	// 是否显启用歌词
	showLyrics: true,

	// Meting API 配置
meting: {
	// Meting API 地址
	// 默认使用官方 API，也可以使用自定义 API
	api: "https://api.i-meto.com/meting/api?server=:server&type=:type&id=:id&r=:r",
	// 音乐平台：netease=网易云音乐, tencent=QQ音乐, kugou=酷狗音乐, xiami=虾米音乐, baidu=百度音乐
	server: "tencent",
	// 类型：song=单曲, playlist=歌单, album=专辑, search=搜索, artist=艺术家
	type: "search",
	// 歌单/专辑/单曲 ID 或搜索关键词
	id: "焚蝶",
	// 认证 token（可选）
	auth: "",
	// 备用 API 配置（当主 API 失败时使用）
	fallbackApis: [
		"https://api.injahow.cn/meting/?server=:server&type=:type&id=:id",
		"https://api.moeyao.cn/meting/?server=:server&type=:type&id=:id",
	],
},

	// 本地音乐配置（当 mode 为 'local' 时使用）
	// 1. 支持传入歌词文件的路径
	// lrc: "/assets/music/lrc/使一颗心免于哀伤-哼唱.lrc",
	// 2. 或者直接填入歌词字符串内容
	// lrc: "[00:00.00]歌词内容...",
	local: {
		playlist: [
			{
				name: "定玄",
				artist: "鸣潮先约电台 / 黄霄雲 / 杨秉音",
				url: "/assets/music/music/鸣潮先约电台 _ 黄霄雲 _ 杨秉音 - 定玄.mp3",
				cover: "/assets/music/cover/鸣潮先约电台 _ 黄霄雲 _ 杨秉音 - 定玄.jpg",
				lrc: "/assets/music/lrc/鸣潮先约电台 _ 黄霄雲 _ 杨秉音 - 定玄.lrc",
			},
			{
				name: "Where Life Blooms (花与生命之咏)",
				artist: "沐可linda / Elena Borroni",
				url: "/assets/music/music/沐可linda _ Elena Borroni - Where Life Blooms (花与生命之咏).mp3",
				cover: "/assets/music/cover/沐可linda _ Elena Borroni - Where Life Blooms (花与生命之咏).jpg",
				lrc: "/assets/music/lrc/沐可linda _ Elena Borroni - Where Life Blooms (花与生命之咏).lrc",
			},
			{
				name: "Triple Threat",
				artist: "三Z-STUDIO / HOYO-MiX",
				url: "/assets/music/music/三Z-STUDIO _ HOYO-MiX - Triple Threat.mp3",
				cover: "/assets/music/cover/三Z-STUDIO _ HOYO-MiX - Triple Threat.jpg",
				lrc: "/assets/music/lrc/三Z-STUDIO _ HOYO-MiX - Triple Threat.lrc",
			},
			{
				name: "RUNNING FOR YOUR LIFE (无所遁藏)",
				artist: "鸣潮先约电台 / Casey Lee Williams",
				url: "/assets/music/music/鸣潮先约电台 _ Casey Lee Williams - RUNNING FOR YOUR LIFE (无所遁藏).mp3",
				cover: "/assets/music/cover/鸣潮先约电台 _ Casey Lee Williams - RUNNING FOR YOUR LIFE (无所遁藏).jpg",
				lrc: "/assets/music/lrc/鸣潮先约电台 _ Casey Lee Williams - RUNNING FOR YOUR LIFE (无所遁藏).lrc",
			},
			{
				name: "那颗星梦见的春日",
				artist: "鸣潮先约电台 / jixwang / 小林未郁",
				url: "/assets/music/music/鸣潮先约电台 _ jixwang _ 小林未郁 - 那颗星梦见的春日.mp3",
				cover: "/assets/music/cover/鸣潮先约电台 _ jixwang _ Tarokiki _ Emi Evans - 远航星的告别.jpg",
				lrc: "/assets/music/lrc/鸣潮先约电台 _ jixwang _ 小林未郁 - 那颗星梦见的春日.lrc",
			},
			{
				name: "于无羁之昼点亮真彩 (Throttle Up!)",
				artist: "鸣潮先约电台 / jixwang / Laco",
				url: "/assets/music/music/鸣潮先约电台 _ jixwang _ Laco - 于无羁之昼点亮真彩 (Throttle Up!).mp3",
				cover: "/assets/music/cover/鸣潮先约电台 _ jixwang _ Laco - 于无羁之昼点亮真彩 (Throttle Up!).jpg",
				lrc: "/assets/music/lrc/鸣潮先约电台 _ jixwang _ Laco - 于无羁之昼点亮真彩 (Throttle Up!).lrc",
			},
			{
				name: "酣梦于彼岸深红",
				artist: "鸣潮先约电台 / jixwang / VISION SOUND",
				url: "/assets/music/music/鸣潮先约电台 _ jixwang _ VISION SOUND - 酣梦于彼岸深红.mp3",
				cover: "/assets/music/cover/鸣潮先约电台 _ jixwang _ VISION SOUND - 酣梦于彼岸深红.jpg",
				lrc: "/assets/music/lrc/鸣潮先约电台 _ jixwang _ VISION SOUND - 酣梦于彼岸深红.lrc",
			},
			{
				name: "愿戴荣光坠入天渊",
				artist: "鸣潮先约电台 / jixwang / VISION SOUND",
				url: "/assets/music/music/鸣潮先约电台 _ jixwang _ VISION SOUND - 愿戴荣光坠入天渊.mp3",
				cover: "/assets/music/cover/鸣潮先约电台 _ jixwang _ VISION SOUND - 愿戴荣光坠入天渊.jpg",
				lrc: "/assets/music/lrc/鸣潮先约电台 _ jixwang _ VISION SOUND - 愿戴荣光坠入天渊.lrc",
			},
			{
				name: "烈阳啊，请见我真名",
				artist: "鸣潮先约电台 / jkinss / Zho Davis / Aderemi Adesoji Adeniyi / VISION SOUND",
				url: "/assets/music/music/鸣潮先约电台 _ jkinss _ Zho Davis _ Aderemi Adesoji Adeniyi _ VISION SOUND - 烈阳啊，请见我真名.mp3",
				cover: "/assets/music/cover/鸣潮先约电台 _ jkinss _ Zho Davis _ Aderemi Adesoji Adeniyi _ VISION SOUND - 烈阳啊，请见我真名.jpg",
				lrc: "/assets/music/lrc/鸣潮先约电台 _ jkinss _ Zho Davis _ Aderemi Adesoji Adeniyi _ VISION SOUND - 烈阳啊，请见我真名.lrc",
			},
			{
				name: "A Necessary Message",
				artist: "塞壬唱片-MSR / Chapters / Ben Hicks / Sofia Silvestri",
				url: "/assets/music/music/塞壬唱片-MSR _ Chapters _ Ben Hicks _ Sofia Silvestri - A Necessary Message.mp3",
				cover: "/assets/music/cover/塞壬唱片-MSR _ Chapters _ Ben Hicks _ Sofia Silvestri - A Necessary Message.jpg",
				lrc: "/assets/music/lrc/塞壬唱片-MSR _ Chapters _ Ben Hicks _ Sofia Silvestri - A Necessary Message.lrc",
			},
			{
				name: "月声尽，心灯明",
				artist: "鸣潮先约电台 / jixwang / Cassie Wei",
				url: "/assets/music/music/鸣潮先约电台 _ jixwang _ Cassie Wei - 月声尽，心灯明.mp3",
				cover: "/assets/music/cover/鸣潮先约电台 _ jixwang _ Cassie Wei - 月声尽，心灯明.jpg",
				lrc: "/assets/music/lrc/鸣潮先约电台 _ jixwang _ Cassie Wei - 月声尽，心灯明.lrc",
			},
			{
				name: "远航星的告别",
				artist: "鸣潮先约电台 / jixwang / Tarokiki / Emi Evans",
				url: "/assets/music/music/鸣潮先约电台 _ jixwang _ Tarokiki _ Emi Evans - 远航星的告别.mp3",
				cover: "/assets/music/cover/鸣潮先约电台 _ jixwang _ Tarokiki _ Emi Evans - 远航星的告别.jpg",
				lrc: "/assets/music/lrc/鸣潮先约电台 _ jixwang _ Tarokiki _ Emi Evans - 远航星的告别.lrc",
			},
			{
				name: "焚蝶",
				artist: "铁痕电台-MSR / Aurora Sky / Lucien X",
				url: "/assets/music/music/铁痕电台-MSR _ Aurora Sky _ Lucien X - 焚蝶.mp3",
				cover: "/assets/music/cover/铁痕电台-MSR _ Aurora Sky _ Lucien X - 焚蝶.jpg",
				lrc: "/assets/music/lrc/铁痕电台-MSR _ Aurora Sky _ Lucien X - 焚蝶.lrc",
			},
		],
	},
};
