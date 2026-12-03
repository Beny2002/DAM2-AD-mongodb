// ============================================================
// DAM2 - ACCESO A DATOS
// PRÁCTICA MONGODB - TIENDA ONLINE
// ============================================================
// Nombre:
// Fecha:
//
// Escribe debajo de cada enunciado la consulta correspondiente.
// Utiliza la chuleta de MongoDB como referencia.
// ============================================================

// BLOQUE 1. EXPLORACIÓN DE LA BASE DE DATOS
// ============================================================

// 1. Muestra todas las bases de datos disponibles.

show dbs


// 2. Selecciona la base de datos `tienda`.

use tienda

// 3. Lista todas sus colecciones.
 show collections
 /*
 ¿Qué hace? Muestra las colecciones que existen dentro de tienda.

Una colección es como una tabla en una base de datos relacional.
 */

// 4. Averigua cuántos documentos tiene cada colección.

show collecions
db.productos.countDocuments()
// 5. Muestra todos los productos registrados.
db.productos.find()
// 6. Obtén un único producto.
db.productos.findOne()
// 7. Descubre qué categorías de productos existen.
db.productos.dis
// 8. Muestra únicamente el nombre y el precio de todos los
// productos, sin mostrar su _id.
db.productos.find(
    {},
    { nombre: 1, precio: 1, _id: 0 }
)

// BLOQUE 2. CONSULTAS Y FILTROS
// ============================================================

// 9. Busca todos los productos de informática.
db.productos.find({
    categoriaId: "CAT01"
})
// 10. Encuentra los productos cuyo precio sea superior a 100 €.
db.productos.find({
    precio: { $gt: NumberDecimal("100") }
})
// 11. Busca los productos que cuestan entre 50 € y 500 €,
// ambos incluidos.
db.productos.find({
    precio: {
        $gte: NumberDecimal("50"),
        $lte: NumberDecimal("500")
    }
})
// 12. Localiza los productos que no tienen stock.
db.productos.find({
    stock: 0
})
// 13. Encuentra los productos con stock superior a 10 unidades
// y precio inferior a 100 €.
db.productos.find({
    stock: { $gt: 10 },
    precio: { $lt: NumberDecimal("100") }
})
// 14. Busca productos pertenecientes a las categorías
// `audio` o `movil`.
db.productos.find({
    categoria: { $in: ["audio", "movil"] }
})
// 15. Encuentra los productos que no pertenecen
// a la categoría `informatica`.
db.productos.find({
    categoriaId: { $ne: "CAT01" }
})

// 16. Busca productos que cuesten menos de 30 € o tengan
// más de 50 unidades en stock.
db.productos.find({
    $or: [
        { precio: { $lt: 30 } },
        { stock: { $gt: 50 } }
    ]
})
// 17. Encuentra productos cuyo precio no sea superior a 100 €.
db.productos.find({
    precio: { $not: { $gt: 100 } }
})
// 18. Localiza todos los productos cuyo nombre contenga
// la palabra `móvil`, sin distinguir mayúsculas de minúsculas.
db.productos.find({
    nombre: { $regex: "móvil", $options: "i" }
})
// BLOQUE 3. CAMPOS, TIPOS Y ORDENACIÓN
// ============================================================

// 19. Encuentra los productos que tienen el campo `descuento`.
db.productos.find({
    descuento: { $exists: true }
})
// 20. Busca los productos que no tienen descuento definido.
db.productos.find({
    descuento: { $exists: false }
})
// 21. Comprueba qué productos tienen el precio almacenado
// como número.
db.productos.find({
    precio: { $type: "number" }
})
// 22. Encuentra los productos cuyo precio de venta
// sea superior a su coste.
db.productos.find({
    $expr: { $gt: ["$precio", "$coste"] }
})
// 23. Ordena los productos del más barato al más caro.
db.productos.find().sort({ precio: 1 })
// 24. Obtén los tres productos más caros.
db.productos.find()
    .sort({ precio: -1 })
    .limit(3)
// 25. Muestra los tres productos más baratos que tengan stock.
db.productos.find({
    stock: { $gt: 0 }
})
    .sort({ precio: 1 })
    .limit(3)
// 26. Implementa una paginación que muestre tres productos
// por página, ordenados por _id.
// Obtén las páginas 1, 2 y 3.
db.productos.find()
    .sort({ _id: 1 })
    .skip(0)
    .limit(3)
db.productos.find()
    .sort({ _id: 1 })
    .skip(3)
    .limit(3)

db.productos.find()
    .sort({ _id: 1 })
    .skip(6)
    .limit(3)
// BLOQUE 4. INSERCIÓN Y ACTUALIZACIÓN
// ============================================================
// IMPORTANTE: trabaja sobre una colección de prácticas.
db.productos_practica.insertOne({
    codigo: "P001",
    nombre: "Portatil gaming",
    categoria: "informatica",
    precio: 900,
    coste: 650,
    stock: 10,
    etiquetas: ["gaming", "oficina"]
})
// 27. Inserta un producto nuevo con código, nombre, categoría,
// precio, coste, stock y etiquetas.
db.productos_practica.insertOne({
    codigo: "P002",
    nombre: "Auriculares",
    categoria: "audio",
    precio: 60,
    coste: 35,
    stock: 25,
    etiquetas: ["musica", "inalambrico"]
})
// 28. Inserta cinco productos adicionales en una única operación.
db.productos_practica.insertMany([
    {
        codigo: "P003",
        nombre: "Ratón",
        categoria: "informatica",
        precio: 25,
        coste: 12,
        stock: 40,
        etiquetas: ["gaming"]
    },
    {
        codigo: "P004",
        nombre: "Monitor",
        categoria: "informatica",
        precio: 200,
        coste: 140,
        stock: 15,
        etiquetas: ["oficina"]
    },
    {
        codigo: "P005",
        nombre: "Altavoz",
        categoria: "audio",
        precio: 45,
        coste: 20,
        stock: 30,
        etiquetas: ["musica"]
    },
    {
        codigo: "P006",
        nombre: "Movil",
        categoria: "movil",
        precio: 350,
        coste: 250,
        stock: 12,
        etiquetas: ["tecnologia"]
    },
    {
        codigo: "P007",
        nombre: "Teclado",
        categoria: "informatica",
        precio: 50,
        coste: 25,
        stock: 0,
        etiquetas: ["gaming", "oficina"]
    }
])
// 29. Cambia el precio de uno de los productos insertados.
db.productos_practica.updateOne(
    { codigo: "P001" },
    { $set: { precio: 850 } }
)
// 30. Incrementa en 20 unidades su stock.
db.productos_practica.updateOne(
    { codigo: "P001" },
    { $inc: { stock: 20 } }
)
// 31. Reduce el precio de todos los productos de una categoría
// multiplicándolo por 0.9.
db.productos_practica.updateMany(
    { categoria: "informatica" },
    { $mul: { precio: 0.9 } }
)

// 32. Añade un campo `activo` con valor true
// a todos los productos.
db.productos_practica.updateMany(
    {},
    { $set: { activo: true } }
)
// 33. Cambia el nombre del campo `activo` por `disponible`.
db.productos_practica.updateMany(
    {},
    { $rename: { activo: "disponible" } }
)
// 34. Elimina el campo `disponible` de un producto.
db.productos_practica.updateOne(
    { codigo: "P001" },
    { $unset: { disponible: "" } }
)
// 35. Realiza una operación upsert sobre un producto
// con código `P999`.
// Si existe, actualízalo; si no, insértalo.
db.productos_practica.updateOne(
    { codigo: "P999" },
    {
        $set: {
            nombre: "Producto nuevo",
            categoria: "informatica",
            precio: 100,
            coste: 60,
            stock: 5
        }
    },
    { upsert: true }
)
// 36. Sustituye completamente uno de los documentos de prueba,
// conservando su _id.
db.productos_practica.replaceOne(
    { codigo: "P002" },
    {
        codigo: "P002",
        nombre: "Auriculares premium",
        categoria: "audio",
        precio: 120,
        coste: 70,
        stock: 15
    }
)
// BLOQUE 5. ELIMINACIÓN
// ============================================================

// 37. Elimina un producto concreto utilizando su código.
db.productos_practica.deleteOne({
    codigo: "P007"
})
// 38. Elimina todos los productos de prueba cuyo stock sea cero.
db.productos_practica.deleteMany({
    stock: 0
})
// 39. Crea una colección temporal, inserta varios documentos
// y vacíala sin eliminar la colección.
db.createCollection("temporal")
db.temporal.insertMany([
    { nombre: "Prueba 1", precio: 10 },
    { nombre: "Prueba 2", precio: 20 },
    { nombre: "Prueba 3", precio: 30 }
])
db.temporal.find()
db.temporal.deleteMany({})
db.temporal.countDocuments()
// 40. Elimina completamente la colecci
// ón temporal.
db.temporal.drop()
show collections
// BLOQUE 6. ARRAYS Y DOCUMENTOS ANIDADOS
// ============================================================

// 41. Busca todos los productos que tengan la etiqueta `gaming`.
db.productos.find({
    etiquetas: "gaming"
})
// 42. Encuentra productos que tengan simultáneamente
// las etiquetas `gaming` y `oficina`.
db.productos.find({
    etiquetas: { $all: ["gaming", "oficina"] }
})
// 43. Busca productos que tengan exactamente dos etiquetas.
db.productos.find({
    etiquetas: { $size: 2 }
})
// 44. Añade una etiqueta `destacado` a un producto.
db.productos.updateOne(
    { codigo: "P001" },
    { $push: { etiquetas: "destacado" } }
)
// 45. Intenta añadir de nuevo `destacado`, evitando duplicados.
db.productos.updateOne(
    { codigo: "P001" },
    { $addToSet: { etiquetas: "destacado" } }
)
// 46. Elimina la etiqueta `destacado`.
db.productos.updateOne(
    { codigo: "P001" },
    { $pull: { etiquetas: "destacado" } }
)
// 47. Añade varias etiquetas en una única operación.
db.productos.updateOne(
    { codigo: "P001" },
    {
        $addToSet: {
            etiquetas: { $each: ["oferta", "novedad", "recomendado"] }
        }
    }
)
// 48. Añade al producto P001 dos valoraciones,
// cada una con usuario y nota.
db.productos.updateOne(
    { codigo: "P001" },
    {
        $push: {
            valoraciones: {
                $each: [
                    { usuario: "ana", nota: 5 },
                    { usuario: "luis", nota: 4 }
                ]
            }
        }
    }
)
// 49. Busca productos con alguna valoración
// de nota igual o superior a 4.
db.productos.find({
    valoraciones: {
        $elemMatch: { nota: { $gte: 4 } }
    }
})
// 50. Busca productos que tengan una valoración realizada
// por `ana` con nota superior o igual a 4.
// Ambas condiciones deben cumplirse en la misma valoración.
db.productos.find({
    valoraciones: {
        $elemMatch: {
            usuario: "ana",
            nota: { $gte: 4 }
        }
    }
})
// 51. Modifica la nota de una valoración concreta
// dentro del array.
db.productos.updateOne(
    {
        codigo: "P001",
        valoraciones: {
            $elemMatch: { usuario: "ana" }
        }
    },
    {
        $set: { "valoraciones.$.nota": 3 }
    }
)
// 52. Incrementa en una unidad las notas de todas
// las valoraciones de un producto de prueba,
// sin superar el valor máximo permitido.
db.productos.insertOne({
    codigo: "PRUEBA-VAL",
    nombre: "Producto de prueba",
    categoriaId: "CAT01",
    precio: NumberDecimal("20.00"),
    coste: NumberDecimal("10.00"),
    stock: 5,
    etiquetas: ["prueba"],
    valoraciones: [
        { usuario: "ana", nota: 3 },
        { usuario: "luis", nota: 5 },
        { usuario: "marta", nota: 4 }
    ]
})

db.productos.updateOne(
    { codigo: "PRUEBA-VAL" },
    {
        $inc: { "valoraciones.$[v].nota": 1 }
    },
    {
        arrayFilters: [
            { "v.nota": { $lt: 5 } }
        ]
    }
)
db.productos.findOne(
    { codigo: "PRUEBA-VAL" },
    { _id: 0, valoraciones: 1 }
)
// BLOQUE 7. AGREGACIONES
// ============================================================

// 53. Calcula el número de productos, el precio medio
// y el stock total de cada categoría.
db.productos.aggregate([
    {
        $group: {
            _id: "$categoriaId",
            numeroProductos: { $sum: 1 },
            precioMedio: { $avg: "$precio" },
            stockTotal: { $sum: "$stock" }
        }
    }
])
// 54. Obtén el precio máximo y mínimo de cada categoría.
db.productos.aggregate([
    {
        $group: {
            _id: "$categoriaId",
            precioMaximo: { $max: "$precio" },
            precioMinimo: { $min: "$precio" }
        }
    }
])
// 55. Calcula el margen de beneficio de cada producto
// (precio - coste).
db.productos.aggregate([
    {
        $project: {
            _id: 0,
            codigo: 1,
            nombre: 1,
            precio: 1,
            coste: 1,
            margen: {
                $subtract: ["$precio", "$coste"]
            }
        }
    }
])
// 56. Calcula el valor total del inventario por categoría
// (precio × stock).
db.productos.aggregate([
    {
        $group: {
            _id: "$categoriaId",
            valorInventario: {
                $sum: {
                    $multiply: ["$precio", "$stock"]
                }
            }
        }
    }
])
// 57. Ordena las categorías según su precio medio,
// de mayor a menor.
db.productos.aggregate([
    {
        $group: {
            _id: "$categoriaId",
            precioMedio: { $avg: "$precio" }
        }
    },
    {
        $sort: { precioMedio: -1 }
    }
])
// 58. Obtén una lista de los nombres de los productos
// agrupados por categoría.
db.productos.aggregate([
    {
        $group: {
            _id: "$categoriaId",
            productos: { $push: "$nombre" }
        }
    }
])
// 59. Descubre qué etiquetas son las más utilizadas.
db.productos.aggregate([
    { $unwind: "$etiquetas" },
    {
        $group: {
            _id: "$etiquetas",
            vecesUtilizada: { $sum: 1 }
        }
    },
    {
        $sort: { vecesUtilizada: -1 }
    }
])
// 60. Genera un informe que incluya, en una única consulta:
// - El número total de productos.
// - Las estadísticas de productos por categoría.
// - La cantidad de productos en los intervalos de precio:
//   0-50 €, 50-200 € y 200 € o más.
db.productos.aggregate([
    {
        $facet: {
            totalProductos: [
                {
                    $count: "total"
                }
            ],

            estadisticasPorCategoria: [
                {
                    $group: {
                        _id: "$categoriaId",
                        numeroProductos: { $sum: 1 },
                        precioMedio: { $avg: "$precio" },
                        stockTotal: { $sum: "$stock" }
                    }
                }
            ],

            productosPorIntervaloPrecio: [
                {
                    $group: {
                        _id: {
                            $switch: {
                                branches: [
                                    {
                                        case: { $lt: ["$precio", NumberDecimal("50")] },
                                        then: "0-50 euros"
                                    },
                                    {
                                        case: { $lt: ["$precio", NumberDecimal("200")] },
                                        then: "50-200 euros"
                                    }
                                ],
                                default: "200 euros o más"
                            }
                        },
                        cantidad: { $sum: 1 }
                    }
                },
                {
                    $sort: { _id: 1 }
                }
            ]
        }
    }
])
// BLOQUE 8. RELACIONES ENTRE COLECCIONES
// ============================================================

// 61. Muestra cada pedido junto con los datos
// del cliente que lo realizó.

// 62. Obtén todos los pedidos de Ana,
// mostrando también la información del cliente.

// 63. Muestra cada línea de pedido junto con:
// - El nombre del producto.
// - Su precio.
// - La cantidad solicitada.
// - El importe total de esa línea (precio × cantidad).

// 64. Obtén los cinco clientes que más dinero han gastado
// en pedidos no cancelados, mostrando su nombre
// y el importe total gastado.

// BLOQUE 9. ÍNDICES Y RENDIMIENTO
// ============================================================

// 65. Consulta los índices existentes en `productos`.
// Ejecuta una búsqueda por categoría y examina
// su plan de ejecución con explain("executionStats").

// 66. Crea un índice compuesto sobre `categoria` y `precio`.
// Ejecuta una consulta que filtre por categoría
// y ordene por precio.
// Compara el plan de ejecución antes y después
// de crear el índice.

// 67. Crea un índice único sobre `codigo` e intenta
// insertar un producto con un código duplicado.
// Explica qué ocurre.

// BLOQUE 10. VALIDACIÓN DE DOCUMENTOS
// ============================================================

// 68. Crea una colección `usuarios` con estas reglas:
// - nombre: obligatorio y de tipo texto.
// - email: obligatorio y de tipo texto.
// - edad: número entre 0 y 120.
// - rol: únicamente `alumno` o `profesor`.

// 69. Comprueba las reglas de validación:
// - Intenta insertar un usuario sin email.
// - Intenta insertar un usuario con edad fuera del intervalo.
// - Intenta insertar un usuario con un rol no permitido.
// - Inserta un usuario válido.
// - Comprueba qué operaciones funcionan y cuáles fallan.

// 70. Modifica la validación mediante collMod para añadir
// el campo obligatorio `activo` de tipo booleano.
// Comprueba que la nueva restricción funciona.

// ============================================================
// FIN DE LA PRÁCTICA - 70 EJERCICIOS
// ============================================================
