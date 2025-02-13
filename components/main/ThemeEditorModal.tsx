"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  Button,
  Typography,
  Stack,
  useMediaQuery,
  useTheme,
  Grid,
  Tabs,
  Tab,
} from "@mui/material";
import { useNotification } from "@/contexts/NotificationContext";
import { themeService } from "@/services/AdminService";
import { useGlobalContext } from "@/contexts/GlobalContext";

interface ThemeEditorModalProps {
  themeData: any;
  onClose: () => void;
  handleReloadTheme: () => void;
}

interface PaletteSubfield {
  main?: string;
  light?: string;
  dark?: string;
  contrastText?: string;
  paper?: string;
  default?: string;
}

interface Palette {
  mode?: string;
  primary?: PaletteSubfield;
  secondary?: PaletteSubfield;
  error?: PaletteSubfield;
  warning?: PaletteSubfield;
  info?: PaletteSubfield;
  success?: PaletteSubfield;
  background?: PaletteSubfield;
  divider?: string;
}

interface JsonData {
  palette?: Palette;
  layout?: {
    [pageName: string]: string[];
  };
}
interface UncontrolledColorPickerProps {
  initialColor: string;
  onFinalColor: (color: string) => void;
}

const UncontrolledColorPicker: React.FC<UncontrolledColorPickerProps> = ({
  initialColor,
  onFinalColor,
}) => {
  const localColorRef = useRef(initialColor);

  return (
    <div className="inline-block">
      <style jsx>{`
        .custom-color-picker {
          -webkit-appearance: none; /* Safari / Chrome */
          -moz-appearance: none;    /* Firefox */
          appearance: none;
          border: none;
          cursor: pointer;
          width: 2rem;
          height: 2rem;
          background: none;
          outline: none;
          margin: 0;
          padding: 0;
          /* Opcional: se quiser uma borda customizada: */
          /* border-radius: 50%; */
        }

        /* Remove a borda padrão dentro do color swatch (Chrome / Safari) */
        .custom-color-picker::-webkit-color-swatch-wrapper {
          padding: 0;
        }

        /* Remove a borda padrão do retângulo interno (Chrome / Safari) */
        .custom-color-picker::-webkit-color-swatch {
          border: none;
          border-radius: 50%;
        }
      `}</style>

      <input
        type="color"
        className="custom-color-picker"
        defaultValue={initialColor}
        onChange={(e) => {
          // Mantém o valor local sem re-renderizar
          localColorRef.current = e.target.value;
        }}
        onBlur={() => {
          // Quando o usuário fecha o pop-up, enviamos a cor final ao pai
          onFinalColor(localColorRef.current);
        }}
      />
    </div>
  );
};

// Sub-campos que normalmente são usados em "primary", "secondary", "error", etc.
const colorSubFields = ["main"];
// const colorSubFields = ["main", "light", "dark", "contrastText"];


const ThemeEditorModal: React.FC<ThemeEditorModalProps> = ({
  themeData,
  handleReloadTheme,
  onClose,
}) => {
  const { showNotification } = useNotification();
  const { showLoading, hideLoading } = useGlobalContext();
  const muiTheme = useTheme();
  const [jsonData, setJsonData] = useState<JsonData>({});
  const [tabIndex, setTabIndex] = useState(0);

  useEffect(() => {
    if (themeData.themeJsonData) {
      try {
        const parsed = JSON.parse(themeData.themeJsonData);
        setJsonData(parsed);
      } catch (error) {
        showNotification(
          "Ocorreu um problema técnico ao carregar o tema, contate a equipe.",
          "error"
        );
      }
    }
  }, [themeData, showNotification]);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabIndex(newValue);
  };

  const handleChangeColor = (
    field:
      | "primary"
      | "secondary"
      | "error"
      | "warning"
      | "info"
      | "success"
      | "background"
      | "divider",
    value: string,
    subField: keyof PaletteSubfield = "main"
  ) => {
    setJsonData((prev) => {
      const newPalette = { ...(prev.palette || {}) };

      if (field === "divider") {
        newPalette.divider = value; // Armazena diretamente
      } else {
        const paletteField = { ...(newPalette[field] || {}) };
        paletteField[subField] = value;
        newPalette[field] = paletteField;
      }

      return { ...prev, palette: newPalette };
    });
  };

  const handleSaveChanges = async () => {
    showLoading();
    try {
      await themeService
        .updateTheme(themeData.themeId, {
          jsonData: JSON.stringify(jsonData),
        })
        .then(() => {
          showNotification("Tema atualizado com sucesso.", "success");
          onClose();
          handleReloadTheme();
        })
        .catch((e) => {
          throw new Error(e.message || "Erro ao atualizar o tema.");
        })
        .finally(() => {
          hideLoading();
        });
    } catch (err: any) {
      console.error(err);
      hideLoading();
      showNotification(
        err.message || "Ocorreu um erro ao salvar as alterações.",
        "error"
      );
    }
  };

  /**
   * Componente auxiliar para renderizar uma grade de color pickers
   * usando o array de subfields (main, light, dark, contrastText).
   */
  const renderColorPickers = (
    paletteKey:
      | "primary"
      | "secondary"
      | "error"
      | "warning"
      | "info"
      | "success",
    title: string
  ) => (
    <Box>
      <Typography variant="h6" sx={{ mb: 1, color: "#fff" }}>
        {title}
      </Typography>
      <Grid container spacing={2}>
        {colorSubFields.map((subField) => (
          <Grid item xs={12} sm={6} md={3} key={subField}>
            <Typography
              variant="subtitle2"
              sx={{ mb: 1, fontWeight: "bold", color: "#e2e2e2" }}
            >
                {subField === "main" 
                ? "Principal" 
                : subField === "light" 
                ? "Tema Claro" 
                :  subField === "dark" 
                ? "Tema Escuro" 
                : subField === "contrastText" 
                ? "Contraste" : subField[0].toUpperCase() + subField.slice(1)}
            </Typography>

            <UncontrolledColorPicker
              initialColor={(jsonData.palette?.[paletteKey] as any)?.[subField] || "#000000"}
              onFinalColor={(finalColor) =>
                handleChangeColor(paletteKey, finalColor, subField as keyof PaletteSubfield)
              }
            />
          </Grid>
        ))}
      </Grid>
    </Box>
  );

  /**
   * Renderiza o conteúdo da aba "Cores do Site":
   * - primary
   * - secondary
   * - background (paper, default)
   * - divider
   */
  const SiteColorsPanel = () => (
    <Stack spacing={4} sx={{ mt: 2 }}>
      {/* Cores Primárias */}
      {renderColorPickers("primary", "Cores Primárias")}

      {/* Cores Secundárias */}
      {renderColorPickers("secondary", "Cores Secundárias")}

      {/* Background */}
      <Box>
        <Typography variant="h6" sx={{ mb: 1, color: "#fff" }}>
          Background
        </Typography>
        <Grid container spacing={2}>
          {["paper", "default"].map((bgField) => (
            <Grid item xs={12} sm={6} md={6} key={bgField}>
              <Typography
                variant="subtitle2"
                sx={{ mb: 1, fontWeight: "bold", color: "#e2e2e2" }}
              >
                {bgField[0].toUpperCase() + bgField.slice(1)}
              </Typography>
              <UncontrolledColorPicker
                initialColor={(jsonData.palette?.background as any)?.[bgField] || "#ffffff"}
                onFinalColor={(finalColor) =>
                  handleChangeColor( "background", finalColor, bgField as keyof PaletteSubfield)
                }
              />
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Divider */}
      <Box>
        <Typography variant="h6" sx={{ mb: 1, color: "#fff" }}>
          Divider
        </Typography>
        <Typography
          variant="subtitle2"
          sx={{ mb: 1, fontWeight: "bold", color: "#e2e2e2" }}
        >
          Cor do Divider
        </Typography>
        <UncontrolledColorPicker
          initialColor={(jsonData.palette?.divider || "#e0e0e0")}
          onFinalColor={(finalColor) =>
            handleChangeColor( "divider", finalColor)
          }
        />
      </Box>
    </Stack>
  );

  /**
   * Renderiza o conteúdo da aba "Cores de Notificações":
   * - error
   * - warning
   * - info
   * - success
   */
  const NotificationsColorsPanel = () => (
    <Stack spacing={4} sx={{ mt: 2 }}>
      {renderColorPickers("error", "Cores de Erro")}
      {renderColorPickers("warning", "Cores de Aviso (Warning)")}
      {renderColorPickers("info", "Cores de Informação (Info)")}
      {renderColorPickers("success", "Cores de Sucesso (Success)")}
    </Stack>
  );

  return (
    <Dialog
      open
      onClose={onClose}
      fullWidth
      maxWidth="md"
      PaperProps={{
        sx: {
          background:
            "linear-gradient(135deg, #7693bb 0%, #7c76cf 100%)",
          color: "#fff",
          borderRadius: 2,
          overflow: "hidden",
        },
      }}
    >
      <DialogTitle
        sx={{
          fontWeight: "bold",
          fontSize: "1.25rem",
          textAlign: "center",
          pb: 0,
        }}
      >
        Editar paleta de Cores
      </DialogTitle>

      <DialogContent sx={{ pt: 2 }}>
        {/* Abas para separar cores do site e cores de notificações */}
        <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
          <Tabs
            value={tabIndex}
            onChange={handleTabChange}
            textColor="inherit"
            indicatorColor="secondary"
            variant="fullWidth"
          >
            <Tab label="Cores Site" />
            <Tab label="Cores Notificações" />
          </Tabs>
        </Box>

        {/* Conteúdo das Abas */}
        {tabIndex === 0 && <SiteColorsPanel />}
        {tabIndex === 1 && <NotificationsColorsPanel />}
      </DialogContent>

      <DialogActions
        sx={{
          px: 3,
          pb: 2,
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <Button
          variant="outlined"
          color="inherit"
          onClick={onClose}
          sx={{
            borderColor: "#e2e2e2",
            color: "#e2e2e2",
            "&:hover": {
              borderColor: "#fff",
              backgroundColor: "rgba(255,255,255,0.1)",
            },
          }}
        >
          Cancelar
        </Button>
        <Button
          variant="contained"
          onClick={handleSaveChanges}
          color="success"
        >
          Salvar
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ThemeEditorModal;
