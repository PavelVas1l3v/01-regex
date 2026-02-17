
const {validateEcmaScriptText, validateDomainZone,validateEmail}=require('./validate')
const {describe,test}= require('@jest/globals')
describe('validate',()=>{
    test('should return true if Ecmascript is provided',() =>{
        expect(validateEcmaScriptText('   ecmascript')).toBe(true)
        expect(validateEcmaScriptText(' ecmascript')).toBe(true)
        expect(validateEcmaScriptText('   ecmascript6')).toBe(true)
        expect(validateEcmaScriptText('   ecmascript16')).toBe(true)
        expect(validateEcmaScriptText('   ECMAscript')).toBe(true)
    })
    test('should return false if Ecmascript is provided',() =>{
        expect(validateEcmaScriptText('   ecmascrip')).toBe(false)
        expect(validateEcmaScriptText('ecmascript0')).toBe(false)
        expect(validateEcmaScriptText('   ecmascript19')).toBe(false)
        expect(validateEcmaScriptText('10   ecmascript16')).toBe(false)
    })
});

describe('validateDomainZone',()=>{
    test('domain zone should be valid',() =>{
        expect(validateDomainZone('abracadabra.il')).toBeTruthy();
        expect(validateDomainZone('abracadabra.org')).toBeTruthy();
        expect(validateDomainZone('abracadabra.com')).toBeTruthy();
        expect(validateDomainZone('abra-cadabra.il')).toBeTruthy();
        expect(validateDomainZone('abra-cadabra2026.il')).toBeTruthy();
        expect(validateDomainZone('abra_cadabra2026.il')).toBeTruthy();
    })
    test('domain zone should be valid',() =>{
        expect(validateDomainZone('abracadabra.ru')).toBeFalsy();
        expect(validateDomainZone('.com')).toBeFalsy();
        expect(validateDomainZone('abracadabra.ru')).toBeFalsy();
    })

})

describe('validateEmail',()=>{
    test('Email is valid',() =>{
        expect(validateEmail('john-smith1990@gmail.com')).toBeTruthy();
        expect(validateEmail('0@gmail.uk')).toBeTruthy();
        expect(validateEmail('john-smith1990@walla.co.il')).toBeTruthy();
    })
    test('Email is not valid',() =>{
        expect(validateEmail('john-smith1990-gmail.com')).toBeFalsy();
        expect(validateEmail('john@smith1990@gmail.com')).toBeFalsy();
        expect(validateEmail('@gmail.com')).toBeFalsy();
        expect(validateEmail('john-smith1990@gmail.m')).toBeFalsy();
        expect(validateEmail('john$smith1990@gmail.com')).toBeFalsy();
        expect(validateEmail('john-smith1990@gmail.commerce')).toBeFalsy();
        expect(validateEmail('john$smith1990@gmail')).toBeFalsy();
    })

})