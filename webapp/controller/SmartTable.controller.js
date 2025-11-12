sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox",
    "sap/m/MessageToast"
], (Controller, MessageBox, MessageToast) => {
    "use strict";

    return Controller.extend("antericinfo.smartable.project4.controller.SmartTable", {

        onInit() {},

        onTabSelect() {
            const oForm = this.byId("SForm");
            if (!oForm) return;

            oForm.getContent().forEach(oControl => {
                if (oControl.isA("sap.m.Input")) {
                    oControl.setValue("");
                    oControl.setValueState("None");
                }
            });
        },

        onValueChange(oEvent) {
            const oInput = oEvent.getSource();
            const sId = oInput.getId().split("--").pop();
            const sValue = (oInput.getValue() || "").trim();

            const showError = () => {
                oInput.setValueState("Error");
                const sText = oInput.getValueStateText();
                sap.m.MessageToast.show(sText);
            };

            const clearError = () => oInput.setValueState("None");

           
            const order = ["id1", "id2", "id3", "idRating", "idPrice", "idMail", "idPassword"];
            const oView = this.getView();
            const currentIndex = order.indexOf(sId);
            if (currentIndex > 0) {
                const prevId = order[currentIndex - 1];
                const prevValue = oView.byId(prevId).getValue();
                if (!prevValue) {
                    showError();
                    return;
                }
            }

            
            if (["id1", "id2", "id3"].includes(sId)) {
                const n = parseFloat(sValue);
                if (isNaN(n) || n < 1 || n > 100) showError();
                else clearError();
                this._updateTotal();
                return;
            }

           
            if (sId === "idRating") {
                if (!/^[1-5]$/.test(sValue)) showError();
                else clearError();
                return;
            }

           
            if (sId === "idPrice") {
                const priceRegex = /^(?!0\d)\d{1,6}(\.\d{1,2})?$/;
                if (!priceRegex.test(sValue) || parseFloat(sValue) <= 0) {
                    showError();
                } else {
                    oInput.setValue(parseFloat(sValue).toFixed(2));
                    clearError();
                }
                return;
            }

           
            if (sId === "idMail") {
                const emailRegex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;
                if (!emailRegex.test(sValue)) showError();
                else clearError();
                return;
            }

           
            if (sId === "idPassword") {
                const passwordRegex = /^(?=.*\d)(?=.*[A-Z])(?=.*[a-z]).{6,}$/;
                if (!passwordRegex.test(sValue)) showError();
                else clearError();
            }
        },

        _updateTotal() {
            const oView = this.getView();
            const iFood = parseFloat(oView.byId("id1").getValue()) || 0;
            const iBeverages = parseFloat(oView.byId("id2").getValue()) || 0;
            const iElectronics = parseFloat(oView.byId("id3").getValue()) || 0;

            const iTotal = iFood + iBeverages + iElectronics;
            const oTotalInput = oView.byId("idTotal");

            oTotalInput.setValue(iTotal);
            if (iTotal < 1 || iTotal > 100) {
                oTotalInput.setValueState("Error");
                oTotalInput.setValueStateText("Total should be between 1 and 100.");
            } else {
                oTotalInput.setValueState("None");
            }
        },

//         onSave() {
//             const oView = this.getView();

//             const aInputs = [
//                 "id1", "id2", "id3"
    
//             ].map(id => oView.byId(id));

//             const bEmpty = aInputs.some(input => !input.getValue());
//             if (bEmpty) {
//                 MessageBox.error("Please fill in all fields before saving.");
//                 return;
//             }

//             const bHasError = aInputs.some(input => input.getValueState() === "Error");
//             if (bHasError) {
//                 MessageBox.error("Please correct invalid inputs before saving.");
//                 return;
//             }

//             MessageBox.success("All values saved successfully!");
//         },
//        

onSave(oEvent) {
            const oView = this.getView();
            const sFood = oView.byId("id1").getValue();
            const sBeverages = oView.byId("id2").getValue();
            const sElectronics = oView.byId("id3").getValue();
            const sTotal = oView.byId("idTotal").getValue();

            
            if (!sFood || !sBeverages || !sElectronics || !sTotal) {
                MessageBox.error("Please fill in all fields correctly before saving.");
                return;
            }

            const aInputs = [
                oView.byId("id1"),
                oView.byId("id2"),
                oView.byId("id3"),
                oView.byId("idTotal")
            ];

            const bHasError = aInputs.some(input => input.getValueState() === "Error");
            if (bHasError) {
                MessageBox.error("Please correct invalid inputs before saving.");
                return;
            }
            MessageBox.information(
                ` Entered Values:\n\nFood: ${sFood}\nBeverages: ${sBeverages}\nElectronics: ${sElectronics}\nTotal: ${sTotal}`,
                { title: "Values Saved Successfully" }
            );
            MessageToast.show("Values saved successfully!");
        },
         onSubmit() {
   
   MessageToast.show("Data submitted successfully!");
}
    
    });
});

