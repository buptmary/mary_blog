import HomeVariants from "@/components/HomeVariants";
import { getAllPosts, getAllSeries, getPostsBySeries } from "@/lib/posts";

export default function HomePage() {
  const allPosts = getAllPosts();
  const recentPosts = allPosts.slice(0, 5);
  const allSeriesNames = getAllSeries();
  const series = allSeriesNames.map((name) => ({
    name,
    count: getPostsBySeries(name).length,
  }));

  return (
    <HomeVariants
      posts={recentPosts}
      allCount={allPosts.length}
      series={series}
    />
  );
}
