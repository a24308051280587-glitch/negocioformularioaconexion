const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middlewares obligatorios en el orden correcto
app.use(express.json());
app.use(cors()); // <-- CORS siempre debe ir arriba para evitar bloqueos
app.use(express.static(__dirname));

// URL de conexión a MongoDB Atlas
const MONGO_URI = "mongodb+srv://a24308051280587_db_user:turris18@cluster0.x0uwpbz.mongodb.net/ClinicaElTurris?retryWrites=true&w=majority";

mongoose.connect(MONGO_URI)
    .then(() => console.log("Conectado exitosamente a MongoDB - CLINICA EL TURRIS"))
    .catch(err => console.error("Error al conectar a MongoDB:", err));

// =========================================================================
// 1. ESQUEMA Y RUTAS PARA PACIENTES (CAMPOS EXACTOS DE TU BD)
// =========================================================================
const PacienteSchema = new mongoose.Schema({
    id_paciente: String,   
    apellidos: String,     
    nombre: String,        
    edad: Number,          
    genero: String,        
    grupo_sanguineo: String, 
    padecimiento: String,  
    RFC: String,             
    seguro_medico: String,   
    telefono: String,      
    correo: String,          
    domicilio: String        
});
const Paciente = mongoose.model('Paciente', PacienteSchema);

app.post('/pacientes', async (req, res) => {
    try {
        const nuevoPaciente = new Paciente(req.body);
        await nuevoPaciente.save();
        res.json({ mensaje: "¡Excelente!, paciente guardado en MongoDB correctamente" });
    } catch (error) {
        res.status(500).json({ error: "No se pudo registrar el paciente", detalle: error.message });
    }
});

app.get('/pacientes', async (req, res) => {
    try {
        const pacientes = await Paciente.find();
        res.json(pacientes);
    } catch (error) {
        res.status(500).json({ error: "No se pudieron obtener los pacientes", detalle: error.message });
    }
});

app.put('/pacientes/:id', async (req, res) => {
    try {
        const pacienteActualizado = await Paciente.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json({ mensaje: "Paciente actualizado correctamente", paciente: pacienteActualizado });
    } catch (error) {
        res.status(500).json({ error: "No se pudo actualizar el paciente", detalle: error.message });
    }
});

app.delete('/pacientes/:id', async (req, res) => {
    try {
        await Paciente.findByIdAndDelete(req.params.id);
        res.json({ mensaje: "Paciente eliminado de MongoDB correctamente" });
    } catch (error) {
        res.status(500).json({ error: "No se pudo eliminar el paciente", detalle: error.message });
    }
});

// =========================================================================
// 2. ESQUEMA Y RUTAS PARA MEDICOS (CORREGIDO CON TUS COLUMNAS REALES)
// =========================================================================
const MedicoSchema = new mongoose.Schema({
    id_medico: String,
    nombre_medico: String,
    especialidad: String,
    num_colegiado: String,
    turno: String,
    nacimiento: String,
    horario: String,
    correo: String,
    RFC: String,
    direccion: String
});
const Medico = mongoose.model('Medico', MedicoSchema);

app.post('/medicos', async (req, res) => {
    try {
        const nuevoMedico = new Medico(req.body);
        await nuevoMedico.save();
        res.json({ mensaje: "Médico guardado en MongoDB correctamente" });
    } catch (error) {
        res.status(500).json({ error: "No se pudo registrar el médico", detalle: error.message });
    }
});

app.get('/medicos', async (req, res) => {
    try { 
        res.json(await Medico.find()); 
    } catch (error) { 
        res.status(500).json({ error: error.message }); 
    }
});

app.put('/medicos/:id', async (req, res) => {
    try { 
        res.json(await Medico.findByIdAndUpdate(req.params.id, req.body, { new: true })); 
    } catch (error) { 
        res.status(500).json({ error: error.message }); 
    }
});

app.delete('/medicos/:id', async (req, res) => {
    try { 
        res.json(await Medico.findByIdAndDelete(req.params.id)); 
    } catch (error) { 
        res.status(500).json({ error: error.message }); 
    }
});

// =========================================================================
// 3. ESQUEMA Y RUTAS PARA CITAS (CORREGIDO CON TUS COLUMNAS REALES)
// =========================================================================
const CitaSchema = new mongoose.Schema({
    nombre_paciente: String,
    nombre_medico: String,
    fecha: String,
    hora: String,
    motivo: String,
    diagnostico: String,
    medicamento: String,
    signos_vitales: String,
    recomendaciones: String
});
const Cita = mongoose.model('Cita', CitaSchema);

app.post('/citas', async (req, res) => {
    try {
        const nuevaCita = new Cita(req.body);
        await nuevaCita.save();
        res.json({ mensaje: "Cita guardada en MongoDB correctamente" });
    } catch (error) {
        res.status(500).json({ error: "No se pudo registrar la cita", detalle: error.message });
    }
});

app.get('/citas', async (req, res) => {
    try { 
        res.json(await Cita.find()); 
    } catch (error) { 
        res.status(500).json({ error: error.message }); 
    }
});

app.put('/citas/:id', async (req, res) => {
    try { 
        res.json(await Cita.findByIdAndUpdate(req.params.id, req.body, { new: true })); 
    } catch (error) { 
        res.status(500).json({ error: error.message }); 
    }
});

app.delete('/citas/:id', async (req, res) => {
    try { 
        res.json(await Cita.findByIdAndDelete(req.params.id)); 
    } catch (error) { 
        res.status(500).json({ error: error.message }); 
    }
});

// =========================================================================
// 4. ESQUEMA Y RUTAS PARA HISTORIALES (CORREGIDO CON TUS COLUMNAS REALES)
// =========================================================================
const HistorialSchema = new mongoose.Schema({
    nombre_paciente: String,
    antecedentes: String,
    alergias: String,
    consultas_anteriores: String,
    Dr_que_atendio_al_pa: String,
    seguro_medico: String,
    incapacidades: String
});
const Historial = mongoose.model('Historial', HistorialSchema);

app.post('/historiales', async (req, res) => {
    try {
        const nuevoHistorial = new Historial(req.body);
        await nuevoHistorial.save();
        res.json({ mensaje: "Historial clínico guardado en MongoDB correctamente" });
    } catch (error) {
        res.status(500).json({ error: "No se pudo registrar el historial", detalle: error.message });
    }
});

app.get('/historiales', async (req, res) => {
    try { 
        res.json(await Historial.find()); 
    } catch (error) { 
        res.status(500).json({ error: error.message }); 
    }
});

app.put('/historiales/:id', async (req, res) => {
    try { 
        res.json(await Historial.findByIdAndUpdate(req.params.id, req.body, { new: true })); 
    } catch (error) { 
        res.status(500).json({ error: error.message }); 
    }
});

app.delete('/historiales/:id', async (req, res) => {
    try { 
        res.json(await Historial.findByIdAndDelete(req.params.id)); 
    } catch (error) { 
        res.status(500).json({ error: error.message }); 
    }
});

// =========================================================================
// PUERTO DE ARRANQUE EN 5000
// =========================================================================
const PORT = 5000; 
app.listen(PORT, () => console.log(`Servidor Backend de CLINICA EL TURRIS corriendo en http://localhost:${PORT}`));