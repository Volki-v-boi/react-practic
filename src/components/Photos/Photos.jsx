import Form from "../Form/Form";
import { getPhotos } from "../../apiService/photos";
import { useEffect, useState } from "react";
import PhotosGalary from "../PhotosGalary/PhotosGalary";
import Button from "../Button/Button";
import Loader from "../Loader/Loader";
export default function Photos() {
  const [query, setQuery] = useState("");
  const [total, setTotal] = useState(0);
  const [pictures, setPictures] = useState([]);
  const [page, setPage] = useState(1);
  const [loader, setLoader] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!query) return;
    setLoader(true);
    getPhotos(query, page)
      .then(({ photos, total_results }) => {
        setPictures((prev) => [...prev, ...photos]);
        //   setPictures([...pictures, ...photos]);
        setTotal(total_results);
        //   setPage(1);
      })
      .catch((error) => setError(error.message))
      .finally(() => setLoader(false));
  }, [query, page]);

  const onSubmit = (data) => {
    setQuery(data);
    setPage(1);
    setPictures([]);
  };

  const onLoadMore = () => {
    setPage(page + 1);
  };

  const isVisibleButton = pictures.length > 0 && total > pictures.length;

  return (
    <>
      <Form onSubmit={onSubmit} />
      <PhotosGalary photos={pictures} />
      {isVisibleButton && <Button onClick={onLoadMore}>Load More</Button>}
      {loader && <Loader />}
      {error && <p>{error}</p>}
    </>
  );
}
