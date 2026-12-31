import { describe, expect, it } from 'vitest';
import { deliveryCountryName, isDeliveryCountrySupported, isValidDeliveryPostalCode, normalizePostalCode } from './deliveryAddress';

describe('delivery address helpers', () => {
    it('normalizes Jersey postcodes for order payloads', () => {
        expect(normalizePostalCode('  je1   1aa ')).toBe('JE1 1AA');
        expect(isValidDeliveryPostalCode('JE', 'je1 1aa')).toBe(true);
        expect(isValidDeliveryPostalCode('JE', 'JE2 4JS')).toBe(true);
        expect(isValidDeliveryPostalCode('JE', 'je23aa')).toBe(true);
    });

    it('rejects non-Jersey postcodes and malformed ones', () => {
        expect(isValidDeliveryPostalCode('JE', 'SW1A 1AA')).toBe(false);
        expect(isValidDeliveryPostalCode('JE', 'GY1 1AA')).toBe(false);
        expect(isValidDeliveryPostalCode('JE', 'JE11')).toBe(false);
        expect(isValidDeliveryPostalCode('GB', 'SW1A 1AA')).toBe(false);
        expect(isValidDeliveryPostalCode('GH', '00233')).toBe(false);
    });

    it('only supports Jersey as a delivery country', () => {
        expect(isDeliveryCountrySupported('JE')).toBe(true);
        expect(isDeliveryCountrySupported('GB')).toBe(false);
        expect(isDeliveryCountrySupported('GH')).toBe(false);
    });

    it('uses customer-facing country names', () => {
        expect(deliveryCountryName('JE')).toBe('Jersey');
    });
});
