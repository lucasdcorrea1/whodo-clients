"use client";

import React, { useState, useEffect, ChangeEvent } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Checkbox,
  FormControlLabel,
  Paper,
  Grid,
  Backdrop,
  CircularProgress,
} from "@mui/material";
import { FiRefreshCw } from "react-icons/fi";
import { IAService } from "@/services/IAService";
import { useNotification } from "@/contexts/NotificationContext";
import { Product, ProductImage } from "@/types/Consultancy";

interface ProductModalProps {
  product?: Product; // Se não informado, consideramos novo produto
  onClose: () => void;
  onSave: (updatedProduct: Product) => void;
}

function extractJSON(responseText: string): unknown {
  let cleaned = responseText.replace(/```/g, "").trim();
  const jsonStart = cleaned.indexOf("{");
  if (jsonStart === -1) {
    throw new Error("JSON não encontrado na resposta");
  }
  cleaned = cleaned.substring(jsonStart);
  const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error("Não foi possível extrair o JSON");
  }
  return JSON.parse(jsonMatch[0]);
}

const ProductModal: React.FC<ProductModalProps> = ({ product, onClose, onSave }) => {
  const { showNotification } = useNotification();

  // Estados para os dados do produto
  const [name, setName] = useState<string>(product?.name || "");
  const [sku, setSku] = useState<string>(product?.sku || "");
  const [description, setDescription] = useState<string>(product?.description || "");
  const [price, setPrice] = useState<string>(product ? String(product.price) : "0");
  const [priceDiscount, setPriceDiscount] = useState<string>(
    product?.priceDiscount ? String(product.priceDiscount) : ""
  );
  const [stockQuantity, setStockQuantity] = useState<string>(
    product?.stockQuantity ? String(product.stockQuantity) : "0"
  );
  const [weight, setWeight] = useState<string>(product?.weight ? String(product.weight) : "0");
  const [isActive, setIsActive] = useState<boolean>(product?.isActive || false);
  const [freeShipping, setFreeShipping] = useState<boolean>(product?.freeShipping || false);
  const [categories, setCategories] = useState<string>(
    product?.categories ? product.categories.join(", ") : ""
  );

  // Estado para as imagens: 5 slots
  const [images, setImages] = useState<(string | null)[]>(() => {
    if (product?.images && product.images.length > 0) {
      const urls = product.images.map((img) => img.url);
      while (urls.length < 5) urls.push("");
      return urls;
    }
    return [null, null, null, null, null];
  });

  // Campos de SEO
  const [seoTags, setSeoTags] = useState<string>(product?.seoTags ? product.seoTags.join(", ") : "");
  const [seoBrands, setSeoBrands] = useState<string>(
    product?.seoBrands ? product.seoBrands.join(", ") : ""
  );
  const [seoTitle, setSeoTitle] = useState<string>(product?.seoTitle || "");
  const [seoDescription, setSeoDescription] = useState<string>(product?.seoDescription || "");

  // Estado para o prompt de IA
  const [aiPrompt, setAiPrompt] = useState<string>("");

  // Estado de loading para travar a tela durante requests (incluindo IA)
  const [modalLoading, setModalLoading] = useState<boolean>(false);

  useEffect(() => {
    setName(product?.name || "");
    setSku(product?.sku || "");
    setDescription(product?.description || "");
    setPrice(product ? String(product.price) : "0");
    setPriceDiscount(product?.priceDiscount ? String(product.priceDiscount) : "");
    setStockQuantity(product?.stockQuantity ? String(product.stockQuantity) : "0");
    setWeight(product?.weight ? String(product.weight) : "0");
    setIsActive(product?.isActive || false);
    setFreeShipping(product?.freeShipping || false);
    setCategories(product?.categories ? product.categories.join(", ") : "");
    setSeoTags(product?.seoTags ? product.seoTags.join(", ") : "");
    setSeoBrands(product?.seoBrands ? product.seoBrands.join(", ") : "");
    setSeoTitle(product?.seoTitle || "");
    setSeoDescription(product?.seoDescription || "");
    setImages(
      product?.images && product.images.length > 0
        ? (() => {
            const urls = product.images.map((img) => img.url);
            while (urls.length < 5) urls.push("");
            return urls;
          })()
        : [null, null, null, null, null]
    );
  }, [product]);

  const handleImageUpload = (index: number, file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setImages((prev) => {
        const newImages = [...prev];
        newImages[index] = reader.result as string;
        return newImages;
      });
    };
    reader.readAsDataURL(file);
  };

  const handleGenerateWithAI = async () => {
    setModalLoading(true);
    try {
      const prompt = `Você é um especialista em marketing digital focado em SEO.
A partir dos dados do produto fornecidos, gere os seguintes campos e retorne SOMENTE um objeto JSON, sem texto ou formatação extra:
{
  "seo_title": "<Título SEO gerado dinamicamente para o produto>",
  "seo_description": "<Descrição SEO gerada dinamicamente para o produto>",
  "seo_tags": "<Lista de tags separadas por vírgula, geradas dinamicamente para o produto>",
  "seo_brands": "<Marcas geradas automaticamente para o produto>",
  "description": "<Descrição gerada automaticamente para o produto>"
}

Dados do produto:
Nome: ${name}
Descrição: ${description}
`;
      const aiResponse = await IAService.getSEOData(prompt);
      console.log({ aiResponse });
      const data = extractJSON(aiResponse) as {
        seo_title?: string;
        seo_description?: string;
        seo_tags?: string;
        seo_brands?: string;
        description?: string;
      };
      console.log({ data });

      setSeoTitle(data.seo_title ?? "");
      setSeoDescription(data.seo_description ?? "");
      setSeoTags(data.seo_tags ?? "");
      setSeoBrands(data.seo_brands ?? "");
      setDescription(data.description ?? "");

      showNotification("Dados gerados com sucesso pela IA.", "success");
    } catch (error: unknown) {
      console.error("Erro ao gerar dados com IA", error);
      showNotification("Erro ao gerar dados com IA.", "error");
    } finally {
      setModalLoading(false);
    }
  };

  const handleSave = () => {
    const updatedProduct: Product = {
      ...product,
      name,
      sku,
      description,
      price: parseFloat(price),
      priceDiscount: priceDiscount ? parseFloat(priceDiscount) : undefined,
      stockQuantity: stockQuantity ? parseInt(stockQuantity, 10) : undefined,
      weight: weight ? parseFloat(weight) : undefined,
      isActive,
      freeShipping,
      categories: categories.split(",").map((cat) => cat.trim()).filter((cat) => cat !== ""),
      images: images.filter((img) => img).map((img) => ({ url: img as string, isMain: false })),
      seoTags: seoTags.split(",").map((tag) => tag.trim()).filter((tag) => tag !== ""),
      seoBrands: seoBrands.split(",").map((b) => b.trim()).filter((b) => b !== ""),
      seoTitle,
      seoDescription,
    };
    try {
      onSave(updatedProduct);
      showNotification("Produto salvo com sucesso.", "success");
    } catch (error: unknown) {
      console.error("Erro ao salvar o produto", error);
      showNotification("Erro ao salvar o produto.", "error");
    }
  };

  return (
    <>
      <Backdrop open={modalLoading} sx={{ zIndex: 1300, color: "#fff" }}>
        <CircularProgress color="inherit" />
      </Backdrop>

      <Dialog open onClose={modalLoading ? () => {} : onClose} fullWidth maxWidth="md">
        <DialogTitle
          sx={{
            background: "linear-gradient(45deg, #2B6CB0, #2C5282)",
            color: "#fff",
            fontWeight: "bold",
          }}
        >
          {product ? "Editar Produto" : "Novo Produto"}
        </DialogTitle>
        <DialogContent
          dividers
          sx={{
            backgroundColor: "#F7FAFC",
            color: "#2D3748",
          }}
        >
          {/* Seção Detalhes do Produto */}
          <Paper
            elevation={0}
            sx={{
              borderRadius: "16px",
              p: 2,
              mb: 2,
              backgroundColor: "#EDF2F7",
              border: "none",
            }}
          >
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <TextField
                  label="Nome"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  fullWidth
                  disabled={modalLoading}
                  variant="filled"
                  InputLabelProps={{ style: { color: "#4A5568" } }}
                  sx={{ backgroundColor: "#E2E8F0", borderRadius: 1 }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  label="SKU"
                  value={sku}
                  onChange={(e) => setSku(e.target.value)}
                  fullWidth
                  disabled={modalLoading}
                  variant="filled"
                  InputLabelProps={{ style: { color: "#4A5568" } }}
                  sx={{ backgroundColor: "#E2E8F0", borderRadius: 1 }}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  label="Descrição"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  multiline
                  rows={3}
                  fullWidth
                  disabled={modalLoading}
                  variant="filled"
                  InputLabelProps={{ style: { color: "#4A5568" } }}
                  sx={{ backgroundColor: "#E2E8F0", borderRadius: 1 }}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <TextField
                  label="Preço"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  type="number"
                  fullWidth
                  disabled={modalLoading}
                  variant="filled"
                  InputLabelProps={{ style: { color: "#4A5568" } }}
                  sx={{ backgroundColor: "#E2E8F0", borderRadius: 1 }}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <TextField
                  label="Preço Desconto"
                  value={priceDiscount}
                  onChange={(e) => setPriceDiscount(e.target.value)}
                  type="number"
                  fullWidth
                  disabled={modalLoading}
                  variant="filled"
                  InputLabelProps={{ style: { color: "#4A5568" } }}
                  sx={{ backgroundColor: "#E2E8F0", borderRadius: 1 }}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <TextField
                  label="Quantidade em Estoque"
                  value={stockQuantity}
                  onChange={(e) => setStockQuantity(e.target.value)}
                  type="number"
                  fullWidth
                  disabled={modalLoading}
                  variant="filled"
                  InputLabelProps={{ style: { color: "#4A5568" } }}
                  sx={{ backgroundColor: "#E2E8F0", borderRadius: 1 }}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <TextField
                  label="Peso (kg)"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  type="number"
                  fullWidth
                  disabled={modalLoading}
                  variant="filled"
                  InputLabelProps={{ style: { color: "#4A5568" } }}
                  sx={{ backgroundColor: "#E2E8F0", borderRadius: 1 }}
                />
              </Grid>
              <Grid item xs={12} md={8}>
                <TextField
                  label="Categorias (separadas por vírgula)"
                  value={categories}
                  onChange={(e) => setCategories(e.target.value)}
                  fullWidth
                  disabled={modalLoading}
                  variant="filled"
                  InputLabelProps={{ style: { color: "#4A5568" } }}
                  sx={{ backgroundColor: "#E2E8F0", borderRadius: 1 }}
                />
              </Grid>
              <Grid item xs={12}>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={isActive}
                      onChange={(e) => setIsActive(e.target.checked)}
                      disabled={modalLoading}
                      sx={{ color: "#4A5568", "&.Mui-checked": { color: "#2C5282" } }}
                    />
                  }
                  label="Produto Ativo"
                />
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={freeShipping}
                      onChange={(e) => setFreeShipping(e.target.checked)}
                      disabled={modalLoading}
                      sx={{ color: "#4A5568", "&.Mui-checked": { color: "#2C5282" } }}
                    />
                  }
                  label="Frete Grátis"
                />
              </Grid>
            </Grid>
          </Paper>

          {/* Seção Imagens do Produto */}
          <Paper
            elevation={0}
            sx={{
              borderRadius: "16px",
              p: 2,
              mb: 2,
              backgroundColor: "#E2E8F0",
              border: "none",
            }}
          >
            <div style={{ marginBottom: 8, fontWeight: "bold", color: "#2D3748" }}>
              Imagens do Produto (máximo 5)
            </div>
            <Grid container spacing={2}>
              {images.map((img, index) => (
                <Grid item xs={6} md={2.4} key={index}>
                  <Paper
                    sx={{
                      borderRadius: "8px",
                      height: 100,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: modalLoading ? "default" : "pointer",
                      backgroundColor: "grey.100",
                    }}
                    onClick={() => {
                      if (!modalLoading) {
                        const fileInput = document.getElementById(`file-input-${index}`);
                        if (fileInput) fileInput.click();
                      }
                    }}
                  >
                    {img ? (
                      <img
                        src={img}
                        alt={`Imagem ${index + 1}`}
                        style={{ maxWidth: "100%", maxHeight: "100%", borderRadius: "8px" }}
                      />
                    ) : (
                      <span>Upload</span>
                    )}
                    <input
                      type="file"
                      id={`file-input-${index}`}
                      style={{ display: "none" }}
                      accept="image/*"
                      onChange={(e: ChangeEvent<HTMLInputElement>) => {
                        if (e.target.files && e.target.files[0]) {
                          handleImageUpload(index, e.target.files[0]);
                        }
                      }}
                      disabled={modalLoading}
                    />
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Paper>

          {/* Seção SEO */}
          <Paper
            elevation={0}
            sx={{
              borderRadius: "16px",
              p: 2,
              backgroundColor: "#E2E8F0",
              border: "none",
            }}
          >
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <Button
                  variant="contained"
                  sx={{
                    background: "linear-gradient(45deg, #2B6CB0, #2C5282)",
                    color: "#fff",
                    "&:hover": { background: "linear-gradient(45deg, #2A5B9C, #274D73)" },
                  }}
                  startIcon={<FiRefreshCw />}
                  onClick={handleGenerateWithAI}
                  fullWidth
                  disabled={modalLoading}
                >
                  Gerar com IA
                </Button>
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  label="Tags (separadas por vírgula)"
                  value={seoTags}
                  onChange={(e) => setSeoTags(e.target.value)}
                  fullWidth
                  disabled={modalLoading}
                  variant="filled"
                  InputLabelProps={{ style: { color: "#4A5568" } }}
                  sx={{ backgroundColor: "#F7FAFC", borderRadius: 1 }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  label="Marcas (separadas por vírgula)"
                  value={seoBrands}
                  onChange={(e) => setSeoBrands(e.target.value)}
                  fullWidth
                  disabled={modalLoading}
                  variant="filled"
                  InputLabelProps={{ style: { color: "#4A5568" } }}
                  sx={{ backgroundColor: "#F7FAFC", borderRadius: 1 }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  label="Título SEO"
                  value={seoTitle}
                  onChange={(e) => setSeoTitle(e.target.value)}
                  fullWidth
                  disabled={modalLoading}
                  variant="filled"
                  InputLabelProps={{ style: { color: "#4A5568" } }}
                  sx={{ backgroundColor: "#F7FAFC", borderRadius: 1 }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  label="Descrição SEO"
                  value={seoDescription}
                  onChange={(e) => setSeoDescription(e.target.value)}
                  fullWidth
                  disabled={modalLoading}
                  multiline
                  rows={2}
                  variant="filled"
                  InputLabelProps={{ style: { color: "#4A5568" } }}
                  sx={{ backgroundColor: "#F7FAFC", borderRadius: 1 }}
                />
              </Grid>
            </Grid>
          </Paper>
        </DialogContent>
        <DialogActions sx={{ backgroundColor: "#2B6CB0" }}>
          <Button onClick={onClose} disabled={modalLoading} sx={{ color: "#fff" }}>
            Cancelar
          </Button>
          <Button
            onClick={handleSave}
            variant="contained"
            sx={{
              backgroundColor: "#2C5282",
              color: "#fff",
              "&:hover": { backgroundColor: "#274D73" },
            }}
            disabled={modalLoading}
          >
            Salvar
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default ProductModal;
