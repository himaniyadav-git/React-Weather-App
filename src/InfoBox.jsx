import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment';
import UmbrellaIcon from '@mui/icons-material/Umbrella';
import './InfoBox.css'

export default function InfoBox({info}) {

    const COLD_URL = "https://plus.unsplash.com/premium_photo-1670493556860-13e006e6faa4?q=80&w=697&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";
    const HOT_URL = "https://images.unsplash.com/photo-1504370805625-d32c54b16100?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";
    const RAIN_URL = "https://images.unsplash.com/photo-1619260584294-8a4e63f5ade5?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";

    return (
        <div className='InfoBox'>
            <div className='cardContainer'>
                    <Card sx={{ maxWidth: 345 }}>
                        <CardMedia
                            sx={{ height: 140 }}
                            image={
                                info.humidity > 80
                                ? RAIN_URL
                                : info.temp > 15
                                ? HOT_URL
                                :COLD_URL
                            }
                            title="green iguana"
                        />
                        <CardContent>
                            <Typography gutterBottom variant="h5" component="div">
                                {info.city}
                                {info.humidity > 80
                                ? <UmbrellaIcon color="primary"/>
                                : info.temp > 15
                                ? <LocalFireDepartmentIcon color="primary"/>
                                : <AcUnitIcon color="primary"/>}
                            </Typography>
                            <Typography variant="body2" component="div" sx={{ color: 'text.secondary' }}>
                                <div>Temperature = {info.temp}&deg;</div>
                                <div>Humidity = {info.humidity}</div>
                                <div>Min Temp = {info.temp_min}&deg;</div>
                                <div>Max Temp = {info.temp_max}&deg;</div>
                                <div>The Weather can be described as <i>{info.weather}</i> and its feels like <i>{info.feelsLike}&deg;</i></div>
                            </Typography>
                        </CardContent>
                
                    </Card>
            </div>
            
        </div>
    );
}