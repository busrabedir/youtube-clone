import { useEffect, useState } from "react";
import api from "../../utils/api";
import SkeletonLoader from "../../components/loader/skeleton-loader";
import Error from "../../components/error";
import Shorts from "../../components/shorts";
import { useSearchParams } from "react-router-dom";
import Card from "../../components/card";

const Feed = () => {
	const [data, setData] = useState([]);
	const [error, setError] = useState(null);
	const [loading, setLoading] = useState(true);
	const [searchParams] = useSearchParams();
	const selectedCategory = searchParams.get("category");

	// sayfa yüklenince
	useEffect(() => {
		setLoading(true);

		// url'deki parametreye göre istek atılacak endpointi belirle
		const url = !selectedCategory
			? "/home"
			: selectedCategory === "trendler"
			? "trending"
			: `/search?query=${selectedCategory}`;

		api
			.get(url)
			.then((res) => setData(res.data.data))
			.catch((err) => setError(err.message))
			.finally(() => setLoading(false));
	}, [selectedCategory]);

	// sadece video tipindeki verileri al
	const videos = data.filter((item) => item.type === "video");

	// sadece shorts_listing tipindeki verileri al
	const shortsListings = data.filter((item) => item.type === "shorts_listing");

	if (loading) return <SkeletonLoader />;

	if (error) return <Error message={error} />;

	return (
		<div className="page">
			<div className="space-y-10">
				{shortsListings[0] && <Shorts data={shortsListings[0].data} />}

				<div className="grid sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4 lg:gap-6">
					{videos.map((video, key) => (
						<Card key={key} video={video} />
					))}
				</div>

				{shortsListings[1] && <Shorts data={shortsListings[1].data} />}
			</div>
		</div>
	);
};

export default Feed;
