DROP POLICY IF EXISTS platform_settings_read ON public.platform_settings;
CREATE POLICY platform_settings_read ON public.platform_settings FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));

CREATE OR REPLACE FUNCTION public.get_commission_rates()
RETURNS TABLE(supplier_pct numeric, customer_pct numeric, delivery_pct numeric)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT default_supplier_commission_pct, default_customer_commission_pct, 5::numeric FROM public.platform_settings LIMIT 1
$$;
REVOKE EXECUTE ON FUNCTION public.get_commission_rates() FROM public, anon;
GRANT EXECUTE ON FUNCTION public.get_commission_rates() TO authenticated, service_role;

DROP POLICY IF EXISTS ratings_read ON public.ratings;
CREATE POLICY ratings_read ON public.ratings FOR SELECT TO authenticated
  USING (rater_id = auth.uid() OR ratee_id = auth.uid() OR public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS brands_insert ON public.brands;
CREATE POLICY brands_insert ON public.brands FOR INSERT TO authenticated
  WITH CHECK (active = true AND char_length(btrim(name)) BETWEEN 1 AND 60);

REVOKE SELECT ON public.supplier_profiles FROM authenticated, anon;
GRANT SELECT (id, user_id, company_name, alias, categories, city, verified, rating, completed_orders, response_rate, created_at, verification_status, verification_note) ON public.supplier_profiles TO authenticated;

CREATE OR REPLACE FUNCTION public.get_supplier_contact_phone(_user_id uuid)
RETURNS text LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT contact_phone FROM public.supplier_profiles
  WHERE user_id = _user_id
    AND (_user_id = auth.uid() OR public.has_role(auth.uid(), 'admin') OR public.is_courier_for_person(_user_id, auth.uid()))
$$;
REVOKE EXECUTE ON FUNCTION public.get_supplier_contact_phone(uuid) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.get_supplier_contact_phone(uuid) TO authenticated, service_role;