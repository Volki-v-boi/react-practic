import { Grid } from "../Grid/Grid";
import PhotosGalaryItem from "../PhotosGalaryItem/PhotosGalaryItem";

export default function PhotosGalary({ photos }) {
  return (
    <Grid>
      {photos.map((photo, index) => {
        return (
          <PhotosGalaryItem key={`${photo.id}-${index}`} photoData={photo} />
        );
      })}
    </Grid>
  );
}
