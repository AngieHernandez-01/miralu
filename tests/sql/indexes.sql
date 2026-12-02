DO $index_assertions$
DECLARE
  index_spec record;
  matching_indexes integer;
BEGIN
  FOR index_spec IN
    SELECT * FROM (VALUES
      ('public.families'::text, 'owner_id'::text),
      ('public.child_approvals'::text, 'approved_by'::text)
    ) AS expected(table_name, column_name)
  LOOP
    SELECT count(*) INTO matching_indexes
    FROM pg_index AS idx
    JOIN pg_class AS table_relation ON table_relation.oid = idx.indrelid
    JOIN pg_class AS index_relation ON index_relation.oid = idx.indexrelid
    JOIN pg_am AS access_method ON access_method.oid = index_relation.relam
    JOIN pg_attribute AS column_attribute
      ON column_attribute.attrelid = idx.indrelid
      AND column_attribute.attnum = idx.indkey[0]
    WHERE table_relation.oid = to_regclass(index_spec.table_name)
      AND column_attribute.attname = index_spec.column_name
      AND access_method.amname = 'btree'
      AND idx.indnatts = 1
      AND idx.indnkeyatts = 1
      AND NOT idx.indisunique
      AND NOT idx.indisprimary
      AND idx.indisvalid
      AND idx.indisready
      AND idx.indpred IS NULL
      AND idx.indexprs IS NULL;

    IF matching_indexes <> 1 THEN
      RAISE EXCEPTION
        'MIRALU_INDEX_ASSERTION: expected one valid non-unique B-tree index on %(%)',
        index_spec.table_name, index_spec.column_name;
    END IF;
  END LOOP;
END
$index_assertions$;
