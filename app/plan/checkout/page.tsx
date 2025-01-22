"use client";

import React, { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Grid,
  Button,
  InputAdornment,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import LockIcon from "@mui/icons-material/Lock";
import PersonIcon from "@mui/icons-material/Person";
import StoreIcon from "@mui/icons-material/Store";
import { motion } from "framer-motion";
import { createDetailedSubscription } from "@/services/AdminService";
import { useNotification } from "@/contexts/NotificationContext";
import { useRouter } from "next/navigation";

const steps = ["Nome da Loja", "Pagamento", "Configuração"];

const CheckoutPage: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [storeName, setStoreName] = useState("");
  const [paymentDetails, setPaymentDetails] = useState({
    cardNumber: "",
    expirationDate: "",
    cvv: "",
    cardHolder: "",
  });
  const { showNotification } = useNotification();
  const router = useRouter();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (name === "storeName") {
      setStoreName(value);
    } else {
      setPaymentDetails((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleNextStep = async () => {
    if (currentStep === 0 && !storeName) {
      alert("Por favor, insira o nome da loja.");
      return;
    }

    if (
      currentStep === 1 &&
      (!paymentDetails.cardNumber || !paymentDetails.cardHolder)
    ) {
      alert("Por favor, preencha todos os campos de pagamento.");
      return;
    }

    if (currentStep === steps.length - 2) {
      try {
        await createDetailedSubscription({
          companyName: storeName,
          companyDescription: "Descrição padrão para assinatura",
          themeId: 1,
          templateId: 1,
          value: 150,
        });
        showNotification("Assinatura criada com sucesso!", "success");
        setCurrentStep((prev) => prev + 1);
      } catch (error: any) {
        showNotification(
          error.message || "Erro ao criar a assinatura. Tente novamente.",
          "error"
        );
      }
      return;
    }

    setCurrentStep((prev) => prev + 1);
  };

  const handlePreviousStep = () => {
    setCurrentStep((prev) => prev - 1);
  };

  const handleGoToStore = () => {
    router.push("/store");
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <Box>
            <Typography
              variant="h5"
              textAlign="center"
              gutterBottom
              sx={{ color: "#FFFFFF", fontWeight: "bold", mb: 3 }}
            >
              Nome da Loja
            </Typography>
            <TextField
              fullWidth
              placeholder="Digite o nome da sua loja"
              name="storeName"
              value={storeName}
              onChange={handleInputChange}
              required
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <StoreIcon sx={{ color: "#8D93AB" }} />
                  </InputAdornment>
                ),
              }}
              sx={{
                "& .MuiInputBase-root": {
                  bgcolor: "#2A2F47",
                  color: "#E0E6F5",
                  borderRadius: "8px",
                  padding: "8px 12px",
                },
                "& .MuiFormLabel-root": {
                  color: "#8D93AB",
                },
              }}
            />
          </Box>
        );

      case 1:
        return (
          <Box>
            <Typography
              variant="h5"
              textAlign="center"
              gutterBottom
              sx={{ color: "#FFFFFF", fontWeight: "bold", mb: 4 }}
            >
              Detalhes do Pagamento
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Número do Cartão"
                  name="cardNumber"
                  value={paymentDetails.cardNumber}
                  onChange={handleInputChange}
                  required
                  inputProps={{ maxLength: 16 }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <CreditCardIcon sx={{ color: "#8D93AB" }} />
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    "& .MuiInputBase-root": {
                      bgcolor: "#2A2F47",
                      color: "#E0E6F5",
                      borderRadius: "12px",
                      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
                    },
                    "& .MuiFormLabel-root": {
                      color: "#8D93AB",
                    },
                  }}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  label="Data de Expiração (MM/AA)"
                  name="expirationDate"
                  value={paymentDetails.expirationDate}
                  onChange={handleInputChange}
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <CalendarTodayIcon sx={{ color: "#8D93AB" }} />
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    "& .MuiInputBase-root": {
                      bgcolor: "#2A2F47",
                      color: "#E0E6F5",
                      borderRadius: "12px",
                      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
                    },
                    "& .MuiFormLabel-root": {
                      color: "#8D93AB",
                    },
                  }}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  label="CVV"
                  name="cvv"
                  value={paymentDetails.cvv}
                  onChange={handleInputChange}
                  required
                  inputProps={{ maxLength: 3 }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <LockIcon sx={{ color: "#8D93AB" }} />
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    "& .MuiInputBase-root": {
                      bgcolor: "#2A2F47",
                      color: "#E0E6F5",
                      borderRadius: "12px",
                      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
                    },
                    "& .MuiFormLabel-root": {
                      color: "#8D93AB",
                    },
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Nome do Titular"
                  name="cardHolder"
                  value={paymentDetails.cardHolder}
                  onChange={handleInputChange}
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <PersonIcon sx={{ color: "#8D93AB" }} />
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    "& .MuiInputBase-root": {
                      bgcolor: "#2A2F47",
                      color: "#E0E6F5",
                      borderRadius: "12px",
                      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
                    },
                    "& .MuiFormLabel-root": {
                      color: "#8D93AB",
                    },
                  }}
                />
              </Grid>
            </Grid>
          </Box>
        );

      case 2:
        return (
          <Box textAlign="center">
            <CheckCircleIcon
              color="success"
              sx={{ fontSize: 80, marginBottom: 2 }}
            />
            <Typography
              variant="h5"
              gutterBottom
              sx={{ color: "#FFFFFF", fontWeight: "bold" }}
            >
              Compra Concluída com Sucesso!
            </Typography>
            <Typography sx={{ color: "#C5C8D3", mb: 3 }}>
              Sua loja <strong>{storeName}</strong> está pronta para ser configurada.
            </Typography>
            <Button
              variant="contained"
              color="success"
              onClick={handleGoToStore}
              sx={{
                background: "linear-gradient(90deg, #43CEA2, #185A9D)",
                color: "#FFFFFF",
                px: 4,
                py: 1.5,
                "&:hover": {
                  background: "linear-gradient(90deg, #185A9D, #43CEA2)",
                },
              }}
            >
              Configurar Loja
            </Button>
          </Box>
        );

      default:
        return null;
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        paddingTop: "5rem",
        zIndex: 20,
        position: "relative",
        background: "transparent",
      }}
    >
      <Box
        sx={{
          width: "100%",
          maxWidth: 600,
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "1rem",
        }}
      >
        {steps.map((step, index) => (
          <motion.div
            key={index}
            className={`flex-1 h-2 mx-1 rounded-full ${
              index <= currentStep ? "bg-blue-500" : "bg-gray-700"
            }`}
            initial={{ scale: 0.9 }}
            animate={{ scale: index <= currentStep ? 1 : 0.9 }}
            transition={{ duration: 0.3 }}
          />
        ))}
      </Box>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{
          width: "100%",
          maxWidth: 600,
          minHeight: 450,
          padding: "2rem",
          background: "#1E213A",
          borderRadius: "1rem",
          boxShadow: "0px 8px 20px rgba(0, 0, 0, 0.6)",
        }}
      >
        {renderStepContent()}
        <Box mt={4} display="flex" justifyContent="space-between">
          {currentStep > 0 && currentStep < steps.length - 1 && (
            <Button
              variant="outlined"
              color="primary"
              onClick={handlePreviousStep}
              sx={{
                color: "#8D93AB",
                borderColor: "#8D93AB",
                "&:hover": { backgroundColor: "#333647" },
              }}
            >
              Voltar
            </Button>
          )}
          {currentStep < steps.length - 1 && (
            <Button variant="contained" color="primary" onClick={handleNextStep}>
              {currentStep === steps.length - 2 ? "Finalizar" : "Próximo"}
            </Button>
          )}
        </Box>
      </motion.div>
    </Box>
  );
};

export default CheckoutPage;
