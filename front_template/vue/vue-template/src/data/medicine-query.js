export const MEDICINES_QUERY = `
  SELECT
      product.id,
      trade_name.name AS tradeName,
      active_substance.name_ru AS activeSubstance,
      active_substance.name_latin AS internationalName,
      COALESCE(primary_group.name, linked_groups.names) AS medicineGroup,
      dosage_form.name AS dosageForm,
      treatment_course.content AS treatmentCourse,
      dosing_regimen.regimen_text AS dosingRegimen
  FROM drug_product AS product
  JOIN trade_name ON trade_name.id = product.trade_name_id
  JOIN active_substance ON active_substance.id = trade_name.substance_id
  JOIN dosage_form ON dosage_form.id = product.dosage_form_id
  LEFT JOIN pharmacotherapeutic_group AS primary_group
      ON primary_group.id = product.group_id
  LEFT JOIN treatment_course
      ON treatment_course.id = dosage_form.course_id
  LEFT JOIN dosing_regimen
      ON dosing_regimen.id = dosage_form.dosing_regimen_id
  LEFT JOIN (
      SELECT
          product_group.drug_product_id,
          group_concat(pharmacotherapeutic_group.name, ', ') AS names
      FROM product_group
      JOIN pharmacotherapeutic_group
          ON pharmacotherapeutic_group.id = product_group.group_id
      GROUP BY product_group.drug_product_id
  ) AS linked_groups ON linked_groups.drug_product_id = product.id
  ORDER BY trade_name.name COLLATE NOCASE
`;

export function mapMedicines(rows) {
  return rows.map((medicine) => ({
    id: medicine.id,
    tradeName: medicine.tradeName,
    activeSubstance: medicine.activeSubstance,
    internationalName: medicine.internationalName,
    group: medicine.medicineGroup ?? '',
    dosageForm: medicine.dosageForm,
    treatmentCourse: medicine.treatmentCourse ?? '',
    dosingRegimen: medicine.dosingRegimen ?? '',
  }));
}
