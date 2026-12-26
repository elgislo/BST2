import { w } from './gerd'

export default [
  w('FAP', 'FAP', 'Familial adenomatous polyposis. Arfgengt heilkenni þar sem hundruð sepa vaxa í ristlinum.', 'Ro 595–596'),
  w('APC', 'APC, APC-geninu, APC-genið', 'Prótein sem heldur aftur af fjölgun frumna með því að láta brjóta β-catenin niður.', 'Ro 188–189'),
  w('β-catenin', 'β-catenin', 'Prótein sem fer í kjarnann og kveikir á genum sem knýja vöxt, ef það er ekki brotið niður.', 'Ro 188–189'),
  w('Osteoma', 'osteoma', 'Góðkynja æxli úr beini, oftast í kjálka eða höfuðkúpu.', 'Ro 596', ['gar_yfirlit']),
  w('Desmoid', 'desmoid', 'Æxli úr bandvefsfrumum. Það vex inn í vefinn í kring en meinvarpast ekki.', 'Ro 793'),
  w('CHRPE', 'CHRPE', 'Dökkir blettir í litþekju sjónhimnunnar sem eru þar frá fæðingu. Þeir skaða ekki sjónina.', '', ['gar_yfirlit']),
  w('Systemic sclerosis', 'systemic sclerosis', 'Ónæmiskerfið á þátt í að skemma litlar æðar og örvefur safnast í húð og líffæri.', 'Ro 132–133'),
  w('Calcinosis', 'calcinosis', 'Kalk sem sest í húð og mjúkvefi þar sem það á ekki að vera.', 'Ro 133', ['cre_kalk']),
  w('Sclerodactyly', 'sclerodactyly', 'Stíf og þykk húð á fingrum.', 'Ro 132–133'),
  w('CAR-T-meðferð', 'CAR-T-meðferð, CAR-T', 'T-frumur eru teknar úr blóði, þeim breytt svo þær þekki tiltekna frumu og þeim svo skilað aftur.', '', ['cre_cart']),
  w('RAB27A', 'RAB27A', 'Prótein sem situr á kornum í frumum og hjálpar þeim að komast á sinn stað og tæmast.', 'Ja 549', ['gri_rab']),
  w('Melanophilin', 'melanophilin', 'Prótein sem tengir RAB27A á litarkorni við myosin Va.', '', ['gri_rab']),
  w('Myosin Va', 'myosin Va', 'Hreyfiprótein sem gengur eftir aktínþræði og dregur korn með sér.', '', ['gri_rab']),
]
