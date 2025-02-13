"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  FormControlLabel,
  Checkbox,
  CircularProgress,
  Backdrop,
} from "@mui/material";
import { useRouter } from "next/navigation";
import { useNotification } from "@/contexts/NotificationContext";

// Tipos do modal
interface BulkEditModalProps {
  onClose: () => void;
  onSave: (updatedFields: any) => Promise<void> | void;
}

const BulkEditModal: React.FC<BulkEditModalProps> = ({ onClose, onSave }) => {
  // Estados dos campos
  const [name, setName] = useState<string>("");
  const [price, setPrice] = useState<string>(""); // para manipulação do input
  const [categories, setCategories] = useState<string>(""); // Ex: "Outros, Animes"
  const [isActive, setIsActive] = useState<boolean | null>(null); // null = não alterar
  const [loading, setLoading] = useState<boolean>(false);

  const { showNotification } = useNotification();
  const router = useRouter();

  const handleSave = async () => {
    // Monta um objeto com somente os campos preenchidos
    const updatedFields: any = {};

    if (name.trim() !== "") {
      updatedFields.name = name;
    }
    if (price.trim() !== "") {
      const parsedPrice = parseFloat(price);
      if (!isNaN(parsedPrice)) {
        updatedFields.price = parsedPrice;
      }
    }
    if (categories.trim() !== "") {
      const catsArray = categories.split(",").map((cat) => cat.trim());
      updatedFields.categories = catsArray;
    }
    if (isActive !== null) {
      updatedFields.isActive = isActive;
    }

    if (Object.keys(updatedFields).length === 0) {
      showNotification("Nenhuma alteração foi feita.", "error");
      return;
    }

    setLoading(true);
    try {
      // Aguarda a operação de salvamento (caso retorne uma Promise)
      await onSave(updatedFields);
      showNotification("Alterações salvas com sucesso.", "success");
      onClose();
      router.refresh();
    } catch (error) {
      showNotification("Erro ao salvar alterações.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Backdrop para bloquear a tela durante o loading */}
      <Backdrop
        open={loading}
        style={{ zIndex: 1300, color: "#fff" }}
        // Impede que o usuário clique para fechar o modal durante o loading
      >
        <CircularProgress color="inherit" />
      </Backdrop>

      <Dialog
        open
        onClose={loading ? () => {} : onClose}
        disableEscapeKeyDown={loading}
      >
        <DialogTitle>Edição em Massa</DialogTitle>
        <DialogContent>
          <TextField
            label="Novo Nome (opcional)"
            variant="outlined"
            fullWidth
            margin="normal"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={loading}
          />

          <TextField
            label="Novo Preço (opcional)"
            variant="outlined"
            fullWidth
            margin="normal"
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            disabled={loading}
          />

          <TextField
            label="Categorias (separe por vírgula)"
            variant="outlined"
            fullWidth
            margin="normal"
            value={categories}
            onChange={(e) => setCategories(e.target.value)}
            helperText="Ex: Roupas, Animes, Eletrônicos"
            disabled={loading}
          />

          <FormControlLabel
            control={
              <Checkbox
                checked={isActive === true}
                indeterminate={isActive === null}
                onChange={() => {
                  if (isActive === null) {
                    setIsActive(true);
                  } else if (isActive === true) {
                    setIsActive(false);
                  } else {
                    setIsActive(null);
                  }
                }}
                disabled={loading}
              />
            }
            label="Ativo? (clique para definir: Ativado / Desativado / Não alterar)"
          />
        </DialogContent>

        <DialogActions>
          <Button onClick={onClose} disabled={loading}>
            Cancelar
          </Button>
          <Button
            onClick={handleSave}
            variant="contained"
            color="primary"
            disabled={loading}
            startIcon={loading ? <CircularProgress size={20} color="inherit" /> : null}
          >
            {loading ? "Salvando..." : "Salvar Alterações"}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default BulkEditModal;
