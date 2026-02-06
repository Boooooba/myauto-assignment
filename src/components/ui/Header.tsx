import myautoMainLogo from '../../assets/myautoMainLogo.png';

export const Header = () => {
  return (
    <header className="bg-white h-[80px] border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-[1200px] mx-auto h-full px-4 flex items-center justify-between">
        <a href="/" className="flex items-center">
          <img
            src={myautoMainLogo}
            alt="MyAuto"
            className="h-[46px] w-auto cursor-pointer"
          />
        </a>
      </div>
    </header>
  );
};
