const ListLayout = ({
  children,
  modal,
}: {
  children: React.ReactNode;
  modal: React.ReactNode;
}) => {
  return (
    <div className="p-6">
      {children}
      {modal}
    </div>
  );
};

export default ListLayout;
