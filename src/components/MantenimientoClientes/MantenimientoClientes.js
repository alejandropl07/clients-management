import React, { useState, useEffect } from "react";
import { useHistory, useParams } from "react-router-dom";
import {
  Box,
  Typography,
  TextField,
  Button,
  Grid,
  MenuItem,
  Paper,
  Avatar,
  IconButton,
  Divider
} from "@material-ui/core";
import {
  Save as SaveIcon,
  ArrowBack as ArrowBackIcon,
  AccountCircle as AccountCircleIcon,
} from "@material-ui/icons";
import Layout from "../Layout/Layout";
import { clienteService, interesesService } from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import { useSnackbar } from "notistack";

const MantenimientoClientes = () => {
  const history = useHistory();
  const { id } = useParams();
  const { user } = useAuth();
  const { enqueueSnackbar } = useSnackbar();
  const [intereses, setIntereses] = useState([]);
  const [formData, setFormData] = useState({
    nombre: "",
    apellidos: "",
    identificacion: "",
    telefonoCelular: "",
    otroTelefono: "",
    direccion: "",
    fNacimiento: "",
    fAfiliacion: "",
    sexo: "",
    resenaPersonal: "",
    imagen: "",
    interesFK: "",
  });
  const [errors, setErrors] = useState({});
  const [imagenPreview, setImagenPreview] = useState("");

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result.split(",")[1];
        setFormData((prev) => ({ ...prev, imagen: base64String }));
        setImagenPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  useEffect(() => {
    cargarIntereses();
    if (id) {
      cargarCliente();
    }
  }, [id]);

  const cargarIntereses = async () => {
    try {
      const data = await interesesService.listado();
      setIntereses(data || []);
    } catch (error) {
      enqueueSnackbar("Error al cargar intereses", { variant: "error" });
    }
  };

  const cargarCliente = async () => {
    try {
      const data = await clienteService.obtener(id);
      const fechaNacimiento = data.fNacimiento
        ? data.fNacimiento.split("T")[0]
        : "";
      const fechaAfiliacion = data.fAfiliacion
        ? data.fAfiliacion.split("T")[0]
        : "";

      setFormData({
        nombre: data.nombre || "",
        apellidos: data.apellidos || "",
        identificacion: data.identificacion || "",
        telefonoCelular: data.telefonoCelular || "",
        otroTelefono: data.otroTelefono || "",
        direccion: data.direccion || "",
        fNacimiento: fechaNacimiento,
        fAfiliacion: fechaAfiliacion,
        sexo: data.sexo || "",
        resenaPersonal: data.resenaPersonal || "",
        imagen: data.imagen || "",
        interesFK: data.interesesId || "",
      });
      if (data.imagen) {
        setImagenPreview(`data:image/jpeg;base64,${data.imagen}`);
      }
    } catch (error) {
      enqueueSnackbar("Error al cargar cliente", { variant: "error" });
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.nombre.trim()) {
      newErrors.nombre = "El nombre es requerido";
    } else if (formData.nombre.length > 50) {
      newErrors.nombre = "El nombre no puede exceder 50 caracteres";
    }
    if (!formData.apellidos.trim()) {
      newErrors.apellidos = "Los apellidos son requeridos";
    } else if (formData.apellidos.length > 100) {
      newErrors.apellidos = "Los apellidos no pueden exceder 100 caracteres";
    }
    if (!formData.identificacion.trim()) {
      newErrors.identificacion = "La identificación es requerida";
    } else if (formData.identificacion.length > 20) {
      newErrors.identificacion =
        "La identificación no puede exceder 20 caracteres";
    }
    if (!formData.telefonoCelular.trim()) {
      newErrors.telefonoCelular = "El teléfono celular es requerido";
    } else if (formData.telefonoCelular.length > 20) {
      newErrors.telefonoCelular =
        "El teléfono celular no puede exceder 20 caracteres";
    }
    if (formData.otroTelefono.length > 20) {
      newErrors.otroTelefono =
        "El otro teléfono no puede exceder 20 caracteres";
    }
    if (!formData.direccion.trim()) {
      newErrors.direccion = "La dirección es requerida";
    } else if (formData.direccion.length > 200) {
      newErrors.direccion = "La dirección no puede exceder 200 caracteres";
    }
    if (!formData.fNacimiento) {
      newErrors.fNacimiento = "La fecha de nacimiento es requerida";
    }
    if (!formData.fAfiliacion) {
      newErrors.fAfiliacion = "La fecha de afiliación es requerida";
    }
    if (!formData.sexo) {
      newErrors.sexo = "El género es requerido";
    }
    if (formData.resenaPersonal.length > 200) {
      newErrors.resenaPersonal = "La reseña no puede exceder 200 caracteres";
    }
    if (!formData.interesFK) {
      newErrors.interesFK = "El interés es requerido";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      return;
    }

    try {
      if (id) {
        await clienteService.actualizar({
          id,
          nombre: formData.nombre,
          apellidos: formData.apellidos,
          identificacion: formData.identificacion,
          celular: formData.telefonoCelular,
          otroTelefono: formData.otroTelefono,
          direccion: formData.direccion,
          fNacimiento: formData.fNacimiento,
          fAfiliacion: formData.fAfiliacion,
          sexo: formData.sexo,
          resennaPersonal: formData.resenaPersonal,
          imagen: formData.imagen,
          interesFK: formData.interesFK,
          usuarioId: user?.userid,
        });
        enqueueSnackbar("Cliente actualizado correctamente", {
          variant: "success",
        });
      } else {
        await clienteService.crear({
          nombre: formData.nombre,
          apellidos: formData.apellidos,
          identificacion: formData.identificacion,
          celular: formData.telefonoCelular,
          otroTelefono: formData.otroTelefono || '',
          direccion: formData.direccion,
          fNacimiento: formData.fNacimiento ? new Date(formData.fNacimiento).toISOString() : '',
          fAfiliacion: formData.fAfiliacion ? new Date(formData.fAfiliacion).toISOString() : '',
          sexo: formData.sexo,
          resennaPersonal: formData.resenaPersonal || '',
          imagen: formData.imagen || '',
          interesFK: formData.interesFK,
          usuarioId: user?.userid,
        });
        enqueueSnackbar("Cliente creado correctamente", {
          variant: "success",
        });
      }
      history.push("/consulta-clientes");
    } catch (error) {
      enqueueSnackbar(
        error.response?.data?.message ||
          `Error al ${id ? "actualizar" : "crear"} cliente`,
        { variant: "error" },
      );
    }
  };

  return (
    <Layout>
      <Box
        style={{
          backgroundColor: "#f8f9fa",
          minHeight: "calc(100vh - 64px)",
          padding: 24,
        }}
      >
        <Box
          style={{
            borderRadius: 8,
            overflow: "hidden",
            boxShadow:
              "0 2px 12px rgba(0, 0, 0, 0.08), 0 1px 3px rgba(0, 0, 0, 0.06)",
          }}
        >
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            style={{
              backgroundColor: " #ffffff",
              padding: "16px 30px",
              borderRadius: 0,
            }}
          >
            <Box display="flex" alignItems="center" style={{ marginRight: 16 }}>
              <input
                accept="image/*"
                style={{ display: "none" }}
                id="image-upload"
                type="file"
                onChange={handleImageChange}
              />
              <label htmlFor="image-upload">
                <IconButton
                  component="span"
                  style={{ padding: 0, marginRight: 12 }}
                >
                  {imagenPreview ? (
                    <Avatar
                      src={imagenPreview}
                      style={{
                        width: 40,
                        height: 40,
                      }}
                    />
                  ) : (
                    <AccountCircleIcon
                      style={{
                        fontSize: 40,
                        color: "#303030",
                      }}
                    />
                  )}
                </IconButton>
              </label>
              <Typography
                variant="h5"
                style={{
                  fontWeight: "bold",
                  color: "#303030",
                  fontSize: "24px",
                }}
              >
                Mantenimiento de clientes
              </Typography>
            </Box>
            <Box>
              <Button
                variant="contained"
                startIcon={<SaveIcon style={{ color: "#303030" }} />}
                onClick={handleSubmit}
                style={{
                  marginRight: 10,
                  backgroundColor: "#F0F0F0",
                  color: "#303030",
                  textTransform: "none",
                  fontWeight: 600,
                  border: "1px solid #d0d0d0",
                }}
              >
                Guardar
              </Button>
              <Button
                variant="contained"
                startIcon={<ArrowBackIcon style={{ color: "#303030" }} />}
                onClick={() => history.push("/consulta-clientes")}
                style={{
                  backgroundColor: "#F0F0F0",
                  color: "#303030",
                  textTransform: "none",
                  border: "1px solid #d0d0d0",
                  fontWeight: 600,
                }}
              >
                Regresar
              </Button>
            </Box>
          </Box>
            <Divider />

          <Paper
            elevation={0}
            style={{
              padding: 30,
              backgroundColor: "#ffffff",
              borderRadius: 0,
            }}
          >
            <form onSubmit={handleSubmit}>
              <Grid container spacing={3}>
                <Grid item xs={12} sm={4}>
                  <TextField
                    fullWidth
                    label="Identificación *"
                    name="identificacion"
                    value={formData.identificacion}
                    onChange={handleChange}
                    error={!!errors.identificacion}
                    helperText={errors.identificacion}
                    variant="outlined"
                    InputProps={{
                      style: { padding: "3px 5px" },
                    }}
                    InputLabelProps={{ style: { color: "#303030" } }}
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <TextField
                    fullWidth
                    label="Nombre *"
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleChange}
                    error={!!errors.nombre}
                    helperText={errors.nombre}
                    variant="outlined"
                    InputProps={{
                      style: { padding: "3px 5px" },
                    }}
                    InputLabelProps={{ style: { color: "#303030" } }}
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <TextField
                    fullWidth
                    label="Apellidos *"
                    name="apellidos"
                    value={formData.apellidos}
                    onChange={handleChange}
                    error={!!errors.apellidos}
                    helperText={errors.apellidos}
                    variant="outlined"
                    InputProps={{
                      style: { padding: "3px 5px" },
                    }}
                    InputLabelProps={{ style: { color: "#303030" } }}
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <TextField
                    fullWidth
                    select
                    label="Género *"
                    name="sexo"
                    value={formData.sexo}
                    onChange={handleChange}
                    error={!!errors.sexo}
                    helperText={errors.sexo}
                    variant="outlined"
                    InputProps={{
                      style: { padding: "3px 5px" },
                    }}
                    InputLabelProps={{ style: { color: "#303030" } }}
                  >
                    <MenuItem value="M">Masculino</MenuItem>
                    <MenuItem value="F">Femenino</MenuItem>
                  </TextField>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <TextField
                    fullWidth
                    label="Fecha de nacimiento *"
                    name="fNacimiento"
                    type="date"
                    value={formData.fNacimiento}
                    onChange={handleChange}
                    error={!!errors.fNacimiento}
                    helperText={errors.fNacimiento}
                    variant="outlined"
                    InputProps={{
                      style: { padding: "3px 5px" },
                    }}
                    InputLabelProps={{
                      shrink: true,
                      style: { color: "#303030" },
                    }}
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <TextField
                    fullWidth
                    label="Fecha de afiliación *"
                    name="fAfiliacion"
                    type="date"
                    value={formData.fAfiliacion}
                    onChange={handleChange}
                    error={!!errors.fAfiliacion}
                    helperText={errors.fAfiliacion}
                    variant="outlined"
                    InputProps={{
                      style: { padding: "3px 5px" },
                    }}
                    InputLabelProps={{
                      shrink: true,
                      style: { color: "#303030" },
                    }}
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <TextField
                    fullWidth
                    label="Teléfono Celular *"
                    name="telefonoCelular"
                    value={formData.telefonoCelular}
                    onChange={handleChange}
                    error={!!errors.telefonoCelular}
                    helperText={errors.telefonoCelular}
                    variant="outlined"
                    InputProps={{
                      style: { padding: "3px 5px" },
                    }}
                    InputLabelProps={{ style: { color: "#303030" } }}
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <TextField
                    fullWidth
                    label="Teléfono Otro"
                    name="otroTelefono"
                    value={formData.otroTelefono}
                    onChange={handleChange}
                    error={!!errors.otroTelefono}
                    helperText={errors.otroTelefono}
                    variant="outlined"
                    InputProps={{
                      style: { padding: "3px 5px" },
                    }}
                    InputLabelProps={{ style: { color: "#303030" } }}
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <TextField
                    fullWidth
                    select
                    label="Interes *"
                    name="interesFK"
                    value={formData.interesFK}
                    onChange={handleChange}
                    error={!!errors.interesFK}
                    helperText={errors.interesFK}
                    variant="outlined"
                    InputProps={{
                      style: { padding: "3px 5px" },
                    }}
                    InputLabelProps={{ style: { color: "#303030" } }}
                  >
                    <MenuItem value="">
                      <em>Seleccione</em>
                    </MenuItem>
                    {intereses.map((interes) => (
                      <MenuItem key={interes.id} value={interes.id}>
                        {interes.descripcion}
                      </MenuItem>
                    ))}
                  </TextField>
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Dirección *"
                    name="direccion"
                    value={formData.direccion}
                    onChange={handleChange}
                    error={!!errors.direccion}
                    helperText={errors.direccion}
                    variant="outlined"
                    InputProps={{
                      style: { padding: "3px 5px", width: "100%" },
                    }}
                    InputLabelProps={{ style: { color: "#303030" } }}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Reseña"
                    name="resenaPersonal"
                    value={formData.resenaPersonal}
                    onChange={handleChange}
                    error={!!errors.resenaPersonal}
                    helperText={errors.resenaPersonal}
                    variant="outlined"
                    InputProps={{
                      style: { width: "100%", padding: "3px 5px" },
                    }}
                    InputLabelProps={{ style: { color: "#303030" } }}
                  />
                </Grid>
              </Grid>
            </form>
          </Paper>
        </Box>
      </Box>
    </Layout>
  );
};

export default MantenimientoClientes;
