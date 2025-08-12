import React, { useEffect } from "react";

const PayPalButton = ({ totalPrice }) => {
  useEffect(() => {
    const existingScript = document.querySelector("#paypal-sdk");

    const loadPayPalButtons = () => {
      if (window.paypal) {
        window.paypal
          .Buttons({
            createOrder: (data, actions) => {
              const amount = Number(totalPrice);
              if (!amount || amount <= 0) {
                alert("Le montant doit être supérieur à 0.");
                return;
              }
              return actions.order.create({
                purchase_units: [
                  {
                    amount: {
                      value: amount.toFixed(2),
                    },
                  },
                ],
              });
            },
            onApprove: (data, actions) => {
              return actions.order
                .capture()
                .then((details) => {
                  alert(
                    `Transaction complétée par ${details?.payer?.name?.given_name || "client"}`
                  );
                })
                .catch((err) => {
                  console.error("Erreur capture PayPal :", err);
                });
            },
            onError: (err) => {
              console.error("Erreur PayPal :", err);
            },
          })
          .render("#paypal-button-container")
          .catch((err) => {
            console.error("Erreur rendu PayPal Buttons :", err);
          });
      } else {
        console.error("PayPal SDK indisponible.");
      }
    };

    if (!existingScript) {
      const script = document.createElement("script");
      script.src =
        "https://www.paypal.com/sdk/js?client-id=ART50ZLUTRsApktCVHMF4i4KzbbnM7o5b80o6tpHwODyTaxZGHaxkFzoWf_P9DStGm4OmmEV9dYB0kJs&currency=EUR";
      script.id = "paypal-sdk";
      script.async = true;
      script.onload = loadPayPalButtons;
      script.onerror = () => console.error("Échec chargement SDK PayPal");
      document.body.appendChild(script);
    } else {
      loadPayPalButtons();
    }

    return () => {
      const container = document.querySelector("#paypal-button-container");
      if (container) container.innerHTML = "";
    };
  }, [totalPrice]);

  return <div id="paypal-button-container" className="my-4"></div>;
};

export default PayPalButton;
