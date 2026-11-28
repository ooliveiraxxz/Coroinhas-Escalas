import {NextResponse,type NextRequest} from 'next/server';

// O aplicativo oficial foi encerrado. Nenhum endpoint de cadastro,
// autenticação local, consulta ou cron pode modificar dados até o reuso.
export function proxy(_request:NextRequest){
 return NextResponse.json(
  {message:'O Escalas São Bento encerrou suas atividades. Este serviço está indisponível.'},
  {status:410,headers:{'Cache-Control':'no-store'}}
 );
}

export const config={matcher:['/api/:path*']};
