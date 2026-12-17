package com.lastdeal.api.dto.response;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public class ReservationResponse {

    private String reservationCode;
    private String productName;
    private BigDecimal amountToPay;
    private String companyName;
    private String pickupAddress;
    private String status;
    private LocalDateTime expiresAt;
    private String instructions;

    public ReservationResponse(String reservationCode, String productName, BigDecimal amountToPay, 
                               String companyName, String pickupAddress, LocalDateTime expiresAt) {
        this.reservationCode = reservationCode;
        this.productName = productName;
        this.amountToPay = amountToPay;
        this.companyName = companyName;
        this.pickupAddress = pickupAddress;
        this.status = "RESERVADO";
        this.expiresAt = expiresAt;
        this.instructions = "Dirija-se a pé ao estabelecimento parceiro e informe o código no balcão para efetuar o pagamento presencial.";
    }

    public String getReservationCode() { return reservationCode; }
    public String getProductName() { return productName; }
    public BigDecimal getAmountToPay() { return amountToPay; }
    public String getCompanyName() { return companyName; }
    public String getPickupAddress() { return pickupAddress; }
    public String getStatus() { return status; }
    public LocalDateTime getExpiresAt() { return expiresAt; }
    public String getInstructions() { return instructions; }
}