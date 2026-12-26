import { w } from './gerd'

export default [
  w('RAS', 'RAS', 'Rofi innan á frumuhimnunni. Þegar kveikt er á honum berst boð um vöxt áfram inn í frumuna.', 'GG 62'),
  w('MEK', 'MEK', 'Ensím í boðkeðju inni í frumunni. Það kveikir á ERK.', 'GG 63'),
  w('ERK', 'ERK', 'Síðasti hlekkur boðkeðjunnar sem hefst á RAS. Fer inn í kjarnann og hefur áhrif á gen.', '', ['noo_lyf']),
  w('PTPN11', 'PTPN11', 'Gen á litningi 12. Það geymir uppskrift að ensíminu SHP2.', '', ['noo_lyf', 'noo_blod']),
  w('RASopathies', 'RASopathies', 'Hópur heilkenna þar sem gen í sömu boðkeðju eru breytt og boðin verða of sterk.', '', ['noo_lyf']),
  w('Trametinib', 'trametinib', 'Lyf sem hindrar ensímið MEK. Það er samþykkt við krabbameini.', '', ['noo_lyf']),
  w('IGF2', 'IGF2', 'Vaxtarefni sem skiptir miklu í móðurkviði. Oftast er aðeins eintakið frá föður lesið.', '', ['bec_yfirlit']),
  w('CDKN1C', 'CDKN1C', 'Gen sem hægir á frumuskiptingu. Oftast er aðeins eintakið frá móður lesið.', '', ['bec_yfirlit']),
  w('Wilms-æxli', 'Wilms-æxli, Wilms-æxlið, Wilms-æxla, Wilms-æxlum', 'Æxli í nýra sem kemur helst fram hjá ungum börnum.', 'Ro 261'),
]
