import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

interface LogoProps{
    url?:string;
    showText?:boolean;
    imgClass?:string;
    textClass?:string,
    imgColor?:string
}

const Logo = ({url = "/", showText= true, imgClass= "size-[40px]", textClass, imgColor}:LogoProps) => {
  return (
    <Link className='outline-0 flex items-center gap-2' to={url}>

                <svg className={cn(imgClass, imgColor)} viewBox="0 0 671 676" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M579 0H92C41.1898 0 0 41.1898 0 92V453C0 503.81 41.1898 545 92 545H165.168C168.772 545 172.097 546.939 173.872 550.077L241.793 670.152C246.352 678.211 258.471 676.281 260.3 667.204L317.586 382.976C318.834 376.784 314.1 371 307.783 371H204.38C198.347 371 193.687 365.698 194.463 359.714L225.741 118.429C227.033 108.461 235.523 101 245.575 101H369.967C383.409 101 393.024 113.996 389.092 126.851L350.5 253H450.992C466.014 253 475.674 268.943 468.719 282.259L339.14 530.371C335.663 537.029 340.493 545 348.004 545H579C629.81 545 671 503.81 671 453V92C671 41.1898 629.81 0 579 0Z" fill="currentColor"/> </svg>

        {/* <img src={logo} alt='Whop'  /> */}
        {showText && (
            <span className={cn('font-bold text-xl leading-tight', textClass)}> Whop.</span>
        )}
    </Link>
  )
}

export default Logo