CREATE OR REPLACE FUNCTION public.has_offer_from_supplier(_supplier_id uuid, _user_id uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.offers o JOIN public.purchase_requests r ON r.id = o.request_id
    WHERE o.supplier_id = _supplier_id AND r.customer_id = _user_id
  )
$$;
REVOKE EXECUTE ON FUNCTION public.has_offer_from_supplier(uuid, uuid) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.has_offer_from_supplier(uuid, uuid) TO authenticated, service_role;

DROP POLICY IF EXISTS supplier_profiles_read ON public.supplier_profiles;
CREATE POLICY supplier_profiles_read ON public.supplier_profiles FOR SELECT TO authenticated
USING (
  user_id = auth.uid()
  OR public.has_role(auth.uid(), 'admin')
  OR public.is_courier_for_person(user_id, auth.uid())
  OR public.has_offer_from_supplier(user_id, auth.uid())
);