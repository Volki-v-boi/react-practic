import GridItem from "../GridItem/GridItem";

export default function PhotosGalaryItem({
  photoData: {
    avg_color,
    alt,
    src: { large },
  },
}) {
  return (
    <GridItem>
      <div style={{ backgroundColor: avg_color, borderColor: avg_color }}>
        <img src={large} alt={alt} />
      </div>
    </GridItem>
  );
}
