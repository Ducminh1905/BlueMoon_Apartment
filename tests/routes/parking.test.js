const {
    normalizeLicensePlate,
    validateVehicleRegistration,
    generateCardNumber
} = require("../../src/parking");

describe("Parking Management (TV5) unit tests", () => {
    test("normalizeLicensePlate trims and uppercases license plate", () => {
        expect(normalizeLicensePlate("  29a-123.45 ")).toBe("29A-123.45");
        expect(normalizeLicensePlate("")).toBe("");
    });

    test("validateVehicleRegistration accepts valid registration data", () => {
        const { data, errors } = validateVehicleRegistration({
            apartment: "a0101",
            vehicleType: "motorbike",
            licensePlate: "29a-12345",
            vehicleBrand: "Honda",
            vehicleModel: "Vision",
            vehicleColor: "Đỏ",
            parkingSpot: "b1-motor-01",
            notes: "Xe chính chủ"
        });

        expect(errors).toHaveLength(0);
        expect(data.apartment).toBe("A0101");
        expect(data.licensePlate).toBe("29A-12345");
        expect(data.parkingSpot).toBe("B1-MOTOR-01");
    });

    test("validateVehicleRegistration reports validation errors for invalid payload", () => {
        const { errors } = validateVehicleRegistration({
            apartment: "!",
            vehicleType: "truck",
            licensePlate: "12",
            vehicleBrand: "A",
            vehicleColor: "",
            parkingSpot: ""
        });

        expect(errors.length).toBe(6);
    });

    test("generateCardNumber produces BM-prefixed card number", () => {
        expect(generateCardNumber()).toMatch(/^BM\d{8}$/);
    });
});
