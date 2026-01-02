import LocationItem from "../../atom/LocationItem";
import { List } from "@mui/material";
export default function LocationList() {
  const subElements = [
    { name: "Geladeira", container: [{ name: "Gaveta de frutas" }] },
    { name: "Fogão" },
    { name: "Microondas" },
    { name: "Freezer" },
  ];
  return (
    <List
      sx={{
        backgroundColor: "background.paper",
        width: "75%",
        borderRadius: 2,
        boxShadow: 1,
      }}
    >
      <LocationItem name="Cozinha" container={subElements} />
    </List>
  );
}
