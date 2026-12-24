export const kabam = (slug: string, label: string) => ({ label: `Kabam: ${label}`, url: `https://playcontestofchampions.com/news/${slug}/` });
export const academy = (slug: string, label: string) => ({ label: `Kabam Academy: ${label}`, url: `https://playcontestofchampions.com/academy/${slug}/` });
export const wiki = (page: string) => ({ label: `MCOC Wiki: ${page.replace(/_/g, ' ')}`, url: `https://marvel-contestofchampions.fandom.com/wiki/${page}` });
