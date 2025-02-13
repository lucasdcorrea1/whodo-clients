import React from "react";
import { Box, TextField } from "@mui/material";
import { NumericFormat } from "react-number-format";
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
      {/* Cabeçalho com chip e logotipo */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 1,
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

      {/* Campo para o Número do Cartão com NumericFormat */}
      <NumericFormat
        value={cardNumber}
        onValueChange={({ value }) => onCardNumberChange(value)}
        format="#### #### #### ####"
        placeholder="0000 0000 0000 0000"
        customInput={TextField}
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
        }}
      />

      {/* Linha inferior com Nome do Titular, Data de Expiração e CVV */}
      <Box
        sx={{
          position: "absolute",
          bottom: 16,
          left: 16,
          right: 16,
          display: "flex",
          gap: 2,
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
