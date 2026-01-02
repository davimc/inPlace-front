import { Collapse, List, ListItemIcon, ListItemText } from "@mui/material";
import ListItemButton from "@mui/material/ListItemButton";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";
import { useState } from "react";
import { ListElementProps } from "@/src/utils/location_types";

export default function LocationItem(props: ListElementProps) {
  const [open, setOpen] = useState(true);

  const handleClick = () => {
    setOpen(!open);
  };
  const isContainer = props.container && props.container.length > 0;
  return (
    <>
      <ListItemButton
        {...(isContainer ? { onClick: handleClick } : {})}
        sx={{
          borderRadius: 1,
          "&:hover": {
            backgroundColor: "secondary.light",
          },
          ...(open &&
            isContainer && {
              backgroundColor: "secondary.light",
            }),
        }}
      >
        {props.icon && (
          <ListItemIcon
            sx={{
              color: "text.secondary",
              minWidth: 36,
            }}
          >
            {props.icon}
          </ListItemIcon>
        )}
        <ListItemText
          primary={props.name}
          slotProps={{
            primary: {
              sx: {
                fontWeight: isContainer ? 500 : 400,
              },
            },
          }}
        />
        {isContainer && (open ? <ExpandLess /> : <ExpandMore />)}
      </ListItemButton>

      {props.container?.map((item, index) => (
        <Collapse
          key={index}
          in={open}
          timeout="auto"
          unmountOnExit
          sx={{ pl: 2 }}
        >
          <List component="div" disablePadding>
            <LocationItem
              name={item.name}
              icon={item.icon}
              container={item.container}
            />
          </List>
        </Collapse>
      ))}
    </>
  );
}
