const express = require("express");
const router = express.Router();

const { MercadoPagoConfig, Preference } = require("mercadopago");

// CONFIG MERCADO PAGO
const client = new MercadoPagoConfig({
  accessToken: process.env.MP_ACCESS_TOKEN
});

// 
// CREAR PREFERENCIA
router.post("/crear-preferencia", async (req, res) => {

  try {

    const { carrito } = req.body;

    if (!carrito || !Array.isArray(carrito) || carrito.length === 0) {

      return res.status(400).json({
        error: "El carrito está vacío"
      });

    }

    const preference = new Preference(client);

    const response = await preference.create({

      body: {

        items: [
          {
            title: "Anticipo DJ",
            quantity: 1,
            unit_price: 1500,
            currency_id: "MXN"
          }
        ],

        back_urls: {

          success: "http://127.0.0.1:5501/Dj/pago-exitoso.html",

          failure: "http://127.0.0.1:5501/Dj/pago-fallido.html",

          pending: "http://127.0.0.1:5501/Dj/pago-pendiente.html"

        },


      }

    });

    res.json({

      init_point: response.init_point,
      sandbox_init_point: response.sandbox_init_point

    });

  } catch (error) {

    console.error("ERROR MERCADO PAGO:", error);

    res.status(500).json({
      error: error.message
    });

  }

});

// WEBHOOK
router.post("/webhook", (req, res) => {

  console.log("WEBHOOK MP:", req.body);

  res.sendStatus(200);

});

module.exports = router;