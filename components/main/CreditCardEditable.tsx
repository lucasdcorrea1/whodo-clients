import React from "react";
import { Box, TextField } from "@mui/material";
import InputMask from "react-input-mask";

export interface CreditCardEditableProps {
  cardNumber: string;
  cardHolder: string;
  expirationDate: string;
  cvv: string;
  onCardNumberChange: (value: string) => void;
  onCardHolderChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onExpirationDateChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onCvvChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const CreditCardEditable: React.FC<CreditCardEditableProps> = ({
  cardNumber,
  cardHolder,
  expirationDate,
  cvv,
  onCardNumberChange,
  onCardHolderChange,
  onExpirationDateChange,
  onCvvChange,
}) => {
  // Verifica se nenhum campo foi preenchido
  const isEmpty =
    !( (cardNumber || "").trim() ||
       (cardHolder || "").trim() ||
       (expirationDate || "").trim() ||
       (cvv || "").trim() );

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: 400,
        height: 220,
        background: "linear-gradient(135deg, #2d3436, #000)",
        borderRadius: "16px",
        boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.3)",
        color: "#fff",
        p: 2,
        mb: 3,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Etiqueta de instrução centralizada na parte superior, um tiquinho mais abaixo */}
      {isEmpty && (
        <Box
          sx={{
            position: "absolute",
            top: "20px",
            left: "50%",
            transform: "translateX(-50%)",
            fontSize: "0.85rem",
            fontWeight: 500,
            color: "#333",
            textShadow: "0px 1px 2px rgba(0,0,0,0.3)",
            pointerEvents: "none",
            textAlign: "center",
            px: 2,
            py: 0.5,
            borderRadius: "8px",
            backgroundColor: "rgba(255,255,255,0.9)",
          }}
        >
          Insira os dados
        </Box>
      )}

      {/* Cabeçalho com chip e logotipo */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 1,
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Representação do chip */}
        <Box
          sx={{
            width: 50,
            height: 40,
            backgroundColor: "#f1c40f",
            borderRadius: "8px",
          }}
        />
        {/* Logotipo estilizado (ex.: MasterCard) */}
        <Box sx={{ position: "relative", width: 50, height: 40 }}>
          <Box
            sx={{
              width: 28,
              height: 28,
              backgroundColor: "#eb001b",
              borderRadius: "50%",
              position: "absolute",
              left: 0,
              top: "50%",
              transform: "translateY(-50%)",
            }}
          />
          <Box
            sx={{
              width: 28,
              height: 28,
              backgroundColor: "#f79e1b",
              borderRadius: "50%",
              position: "absolute",
              left: 20,
              top: "50%",
              transform: "translateY(-50%)",
            }}
          />
        </Box>
      </Box>

      {/* Campo para o Número do Cartão com InputMask */}
      <InputMask
        mask="#### #### #### ####"
        value={cardNumber}
        onChange={(e) => onCardNumberChange(e.target.value)}
        maskChar=""
      >
        {(inputProps: any) => (
          <TextField
            {...inputProps}
            placeholder="0000 0000 0000 0000"
            InputProps={{
              disableUnderline: true,
              style: {
                fontSize: "1.2rem",
                letterSpacing: "0.3rem",
                color: "#fff",
              },
            }}
            sx={{
              position: "absolute",
              top: "50%",
              left: 16,
              width: "calc(100% - 32px)",
              transform: "translateY(-50%)",
              zIndex: 1,
            }}
          />
        )}
      </InputMask>

      {/* Linha inferior com Nome do Titular, Data de Expiração e CVV */}
      <Box
        sx={{
          position: "absolute",
          bottom: 16,
          left: 16,
          right: 16,
          display: "flex",
          gap: 2,
          zIndex: 1,
        }}
      >
        <TextField
          name="cardHolder"
          value={cardHolder}
          onChange={onCardHolderChange}
          placeholder="NOME DO TITULAR"
          variant="standard"
          InputProps={{
            disableUnderline: true,
            style: {
              fontSize: "0.8rem",
              color: "#fff",
              fontWeight: "bold",
            },
          }}
          sx={{ width: "55%" }}
        />
        <InputMask
          mask="99/99"
          value={expirationDate}
          onChange={onExpirationDateChange}
          maskChar=""
        >
          {(inputProps: any) => (
            <TextField
              {...inputProps}
              name="expirationDate"
              placeholder="MM/AA"
              variant="standard"
              InputProps={{
                disableUnderline: true,
                style: {
                  fontSize: "0.8rem",
                  color: "#fff",
                  fontWeight: "bold",
                },
              }}
              sx={{ width: "20%" }}
            />
          )}
        </InputMask>
        <InputMask mask="999" value={cvv} onChange={onCvvChange} maskChar="">
          {(inputProps: any) => (
            <TextField
              {...inputProps}
              name="cvv"
              placeholder="CVV"
              variant="standard"
              InputProps={{
                disableUnderline: true,
                style: {
                  fontSize: "0.8rem",
                  color: "#fff",
                  fontWeight: "bold",
                },
              }}
              sx={{ width: "20%" }}
            />
          )}
        </InputMask>
      </Box>
    </Box>
  );
};

export default CreditCardEditable;
